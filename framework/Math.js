        (function(){

          let lkmath = {
            pow: function(x) {
              let result = "<sup class='sup'>"+x+"</sup>";
              return result;
            },
            writeMath: function(a) {        
                let result = "<span id='MathTex'><i>"+a+"</i></span>";
                return result;
            },
            pow: function(x) {
              let result = "<sup class='sup'>"+x+"</sup>";
              return result;
            }, 
            sub: function(x) {
              let result = "<sub class='sub'>"+x+"</sub>";
              return result;
            },
            MathNumber: function(a){
              let result = "<span id='MathTex'>"+a+"</span>";
              return result;
            }, 
            somme: function(i,v,n) {
              let up = "<sup class='Somsup'><i>"+n+"</i></sup>";
              let down = "<sub class='Somsub'><i>"+i+"</i>="+v+"</sub>";
              let sign = "<span class='sign'>&sum;</span>";
              let align = "<span class='stack'>"+up+sign+down+"</span>";
              let result = "<span class='math'>"+align+"</span>";
              return result;
            },
            produit: function(i,v,n) {
              let up = "<sup class='Somsup'><i>"+n+"</i></sup>";
              let down = "<sub class='Somsub'><i>"+i+"</i>="+v+"</sub>";
              let sign = "<span class='sign'>&prod;</span>";
              let align = "<span class='stack'>"+up+sign+down+"</span>";
              let result = "<span class='math'>"+align+"</span>";
              return result;
            },
            radical: function(v) {
              let sign = "<span class='sqrt' style='line-height: 135%;'>"+v+"</span>";
              let result = "<span class='math'>"+sign+"</span>";
              return result;
            },
            moins: function() {
              let resultat;
              resultat = "<span style='font-family: times;font-size: 3.5vh;position: relative;top: 2.5px;'>&minus;</span>";
              return resultat;
            },
            plus: function() {
              let resultat;
              resultat = "<span class='plus'>+</span>";
              return resultat;
            },
            fois: function() {
              let resultat;
              resultat = "<span class='fois'>&times;</span>";
              return resultat;
            },
            equal: function() {
              let resultat;
              resultat = "<span class='equal'>=</span>";
              return resultat;
            },
            Delta: function() {
              let resultat;
              resultat = "<span class='MathTex' style='font-size: 4vh;'><b>"+"&Delta;"+"</b></span>";
              return resultat;
            },
            fraction: function(n,d) {
              let num = "<span class='num'>"+n+"</span>";
              let fracbar = "<span class='fracbar'>/</span>"; 
              let den = "<span class='den'>"+d+"</span>";
              let frac = "<span class='frac'>"+num+fracbar+den+"</span>";
              let result = "<span class='math'>"+frac+"</span>";
              return result;    
            },
            infinity: function() {
              let resultat;
              resultat = "<span class='infty'>&infin;</span>";
              return resultat;
            },
            forAll: function() {
              let resultat;
              resultat = "<span class='forall'>&forall;</span>";
              return resultat;
            },
            exist: function() {
              let resultat;
              resultat = "<span class='forall'>&exist;</span>";
              return resultat;
            },
            prop: function() {
              let resultat;
              resultat = "<span class='forall'>&prop;</span>";
              return resultat;
            },
            part: function() {
              let resultat;
              resultat = "<span class='forall'>&part;</span>";
              return resultat;
            },
            oslash: function() {
              let resultat;
              resultat = "<span class='forall'>&oslash;</span>";//oslash = solution null
              return resultat;
            },
            empty: function() {
              let resultat;
              resultat = "<span class='forall'>&empty;</span>";
              return resultat;
            },
            primitive: function(i,n) {
              let up = "<sup><i>"+n+"</i></sup>";
              let down = "<sub><i>"+i+"</i></sub>";
              let sign = "<span class='sg'>&int;</span>";
              let align = "<span class='int'>"+up+sign+down+"</span>";
              let result = "<span class='math'>"+align+"</span>";
              return result;
            },
            big: function(b) {
              let result;
              result = "<span class='big'>"+b+"</span>";
              return result;
            }
          }
          if(!window.B){
            window.B=lkmath;
          }
        })()