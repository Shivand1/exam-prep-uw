// =====================================================================
//  mathfmt.js  — turn the loose plain-text math in the course JSON into
//  properly formatted HTML: Unicode symbols (α β θ ω π √ ∫ Σ …),
//  real superscripts/subscripts, vector arrows, and bracketed matrices.
//
//  It is applied ONLY to text nodes, never inside <code>/<pre> (code stays
//  literal), so C++ like v_x or x^2 in code blocks is untouched.
// =====================================================================
(function(global){
  const GREEK = {
    alpha:"α", beta:"β", gamma:"γ", delta:"δ", epsilon:"ε", zeta:"ζ",
    eta:"η", theta:"θ", iota:"ι", kappa:"κ", lambda:"λ", mu:"µ", nu:"ν",
    xi:"ξ", pi:"π", rho:"ρ", sigma:"σ", tau:"τ", phi:"φ", chi:"χ",
    psi:"ψ", omega:"ω",
    Gamma:"Γ", Delta:"Δ", Theta:"Θ", Lambda:"Λ", Xi:"Ξ", Pi:"Π",
    Sigma:"Σ", Phi:"Φ", Psi:"Ψ", Omega:"Ω"
  };
  const WORD = {
    "sqrt":"√", "integral":"∫", "infinity":"∞", "infty":"∞",
    "degrees":"°", "deg":"°", "cdot":"·", "times":"×", "approx":"≈",
    "neq":"≠", "leq":"≤", "geq":"≥", "<=":"≤", ">=":"≥", "!=":"≠",
    "->":"→", "=>":"⇒", "<->":"↔", "+-":"±", "pm":"±", "...":"…",
    "partial":"∂", "nabla":"∇", "propto":"∝", "in ":"∈ ", "forall":"∀",
    "exists":"∃", "subset":"⊂", "union":"∪", "intersect":"∩", "Re":"ℝ"
  };
  const SUP = {"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","+":"⁺","-":"⁻","n":"ⁿ","i":"ⁱ"};
  const SUB = {"0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","+":"₊","-":"₋","x":"ₓ","a":"ₐ","e":"ₑ"};

  function supStr(s){ // use real unicode if every char maps, else <sup>
    if([...s].every(c=>SUP[c]!==undefined)) return [...s].map(c=>SUP[c]).join("");
    return "<sup>"+escapeInner(s)+"</sup>";
  }
  function subStr(s){
    if([...s].every(c=>SUB[c]!==undefined)) return [...s].map(c=>SUB[c]).join("");
    return "<sub>"+escapeInner(s)+"</sub>";
  }
  function escapeInner(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

  // Convert one plain-text string (already HTML-escaped context: we return HTML)
  function convert(text){
    let s = text;

    // 1. R^n / R2 / R3  -> ℝⁿ  (common in linear algebra)
    s = s.replace(/\bR\^?([0-9n])\b/g, (m,n)=> "ℝ"+(SUP[n]||("<sup>"+n+"</sup>")));

    // 2. multi-char symbols / operators (longest first)
    s = s.replace(/<->|<=|>=|!=|->|=>|\+-|\.\.\./g, m=>WORD[m]||m);
    s = s.replace(/\bsqrt\b/g,"√").replace(/\bintegral\b/g,"∫")
         .replace(/\binfinity\b|\binfty\b/g,"∞").replace(/\bcdot\b/g,"·")
         .replace(/\btimes\b/g,"×").replace(/\bapprox\b/g,"≈")
         .replace(/\bpropto\b/g,"∝").replace(/\bpartial\b/g,"∂")
         .replace(/\bpm\b/g,"±").replace(/\s*\bdegrees?\b/g,"°");

    // 3. Greek words -> letters. Longer names first. Boundary at start; at the
    //    end allow a following _ or ^ (so "theta_0" and "omega^2" convert too).
    const names = Object.keys(GREEK).sort((a,b)=>b.length-a.length);
    const greekRe = new RegExp("\\b("+names.join("|")+")(?=$|[^A-Za-z]|_|\\^)","g");
    s = s.replace(greekRe, (m,g)=>GREEK[g]||m);

    // 4. subscripts:  x_{ab}  or  x_a  (base may be a Greek letter now)
    s = s.replace(/_\{([^}]{1,8})\}/g, (m,g)=>subStr(g));
    s = s.replace(/([A-Za-zαβγδεζηθικλµνξπρστφχψωΓ∆ΘΛΞΠΣΦΨΩ∞ℝ])_([A-Za-z0-9]{1,3})\b/g, (m,base,g)=>base+subStr(g));

    // 5. superscripts:  x^{ab}  or  x^2  or  x^n  or  x^-1
    s = s.replace(/\^\{([^}]{1,8})\}/g, (m,g)=>supStr(g));
    s = s.replace(/\^(-?[A-Za-z0-9]{1,3})\b/g, (m,g)=>supStr(g));
    s = s.replace(/\^(-?[0-9]+)/g, (m,g)=>supStr(g));

    // 6. simple fractions a/b stay as-is (readable); but d/dx etc stay literal.

    // 7. vector arrow: **v** already bold; also convert  vec(v) -> v with arrow
    s = s.replace(/\bvec\(([^)]{1,6})\)/g, (m,g)=>g+"\u20d7");

    return s;
  }

  // Matrix detection: a token like [1 2; 3 4] or [1,2;3,4] -> real bracketed matrix table
  function renderMatrices(html){
    // match [...] containing at least one ';' and only numbers/.,/-/space/fractions
    return html.replace(/\[([-0-9.,/\s]*;[-0-9.,/;\s]*)\]/g, (m, body)=>{
      const rows = body.split(";").map(r=>r.trim()).filter(r=>r.length);
      if(rows.length<1) return m;
      const cells = rows.map(r=>r.split(/[, ]+/).filter(x=>x.length));
      const w = cells[0].length;
      if(w===0 || !cells.every(r=>r.length===w)) return m; // ragged -> leave alone
      let t='<span class="matrix"><span class="mbrk">[</span><span class="mgrid">';
      cells.forEach(r=>{ r.forEach(c=> t+='<span class="mcell">'+escapeInner(c)+'</span>'); });
      t+='</span><span class="mbrk">]</span></span>';
      t=t.replace('<span class="mgrid">','<span class="mgrid" style="grid-template-columns:repeat('+w+',auto)">');
      return t;
    });
  }

  // Walk an element, converting text nodes but skipping code/pre/script/style.
  function prettify(root){
    if(!root) return;
    // first pass: matrices on the HTML of blocks (so brackets/grid survive)
    // handled per-text-node below for symbols; matrices need element-level, do on innerHTML of non-code blocks
    const SKIP = new Set(["CODE","PRE","SCRIPT","STYLE","TEXTAREA"]);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node){
        let p=node.parentNode;
        while(p && p!==root){ if(SKIP.has(p.nodeName)) return NodeFilter.FILTER_REJECT; p=p.parentNode; }
        return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes=[]; let n; while(n=walker.nextNode()) nodes.push(n);
    nodes.forEach(node=>{
      const out = convert(node.nodeValue);
      if(out!==node.nodeValue){
        const span=document.createElement("span");
        span.innerHTML=out;
        node.parentNode.replaceChild(span, node);
      }
    });
    // matrices: run on each block element's innerHTML, skipping code
    root.querySelectorAll("p,li,td,th,div,span").forEach(el=>{
      if(el.querySelector("code,pre")) return;
      if(el.children.length && [...el.children].some(c=>["CODE","PRE"].includes(c.nodeName))) return;
      if(/\[[-0-9.,/\s]*;[-0-9.,/;\s]*\]/.test(el.innerHTML)){
        el.innerHTML = renderMatrices(el.innerHTML);
      }
    });
  }

  global.MathFmt = { convert, renderMatrices, prettify };
})(window);
