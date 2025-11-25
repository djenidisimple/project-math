    /**
     * We can to find the solution of problem mathematics
     * @returns {string}
     */
        class ResoudreP
        {
            constructor(n)
            {
                this.n=n;
            }
            afficher()
            {
                var a,b,i;
                    a=1;
                    i=0;
                while (a<this.n) {
                    b=this.n%a;
                    a++;
                    if (b==0) {
                        i++;
                    }
                }
                if (i>1 || this.n == 1 || this.n == 0) {
                    return this.n+" n'est pas premier";
                }else{
                    return this.n+" est premier";
                }
            }
        }
        /**
         * 
         * @param {Number} d 
         * @returns {Array}
         */
        function diviseurCom (d) {

            let div=[],filtrer=[],i=1,resultat=[];
         
                for(i;i<=(d);i++){       
            
                    if((d)%i == 0){
                        div[i-1]="<li>"+i+"</li>";
                    }else{
                        div[i-1]=0;
                    }
                }
            filtrer = div.filter((n)=>n!=0);
            let res = filtrer.join(" ");
            resultat = res;
            return resultat;
     
        }
        /**
         * 
         * @param {Number} d 
         * @returns {Number}
         */
        function Countdiviseur (d) {

            let div=[],filtrer=[],i=1,resultat;
         
                for(i;i<=(d);i++){       
            
                    if((d)%i == 0){
                        div[i-1]=i;
                    }else{
                        div[i-1]=0;
                    }
                }
            filtrer = div.filter((n)=>n!=0);
            let count = filtrer.length;
            resultat = count;
            return resultat;
     
        }
        /**
         * La fonction retourne une valeur qui a été simplifier par la racine carré
         * @param {Number} e 
         * @returns {Number}
         */
        function decomp(e) {
            let div=[],filtrer=[],i=1,resultat,nouv;
         
                for(i;i<=(e);i++){       
            
                    if((e)%i == 0){
                        div[i-1]=i;
                    }else{
                        div[i-1]=0;
                    }
                }
            filtrer = div.filter((n)=>perSqrt(n));
            nouv = filtrer.filter((n)=>n!=0);
            let count = nouv.length;
            resultat = Math.sqrt(nouv[count-1]);
            return resultat;
        }
        /**
         * la fonction nous donne une valeur absolue
         * @param {Number} a 
         * @param {Number} b 
         * @returns {Number}
         */
        function PGCD(a,b) {
             let reste,div,resultat;
             div = a/b;
             reste = a%b;
             if (reste!=0) {
                a = b;
                b = reste;
             }
             return Math.abs(b);
        }
        /**
         * 
         * @param {Number} p 
         * @returns {boolean}
         */
        function prime(p){
            let cal = [],tab,resultat;
            for(let i=1;i<=(p);i++){
                cal[i-1] = (p)%i;
            }
            tab = cal.filter((n)=> n == 0);
            resultat = (tab.length == 2)? true : false;
            return resultat;
        }
        /**
         * 
         * @param {Number} x 
         * @returns {boolean}
         */
        function int(x) {
            let result = x|0,resultat;
            resultat = (result == x)? true : false;
            return resultat 
        }
        /**
         * 
         * @param {Number} n 
         * @returns {boolean}
         */
        function perSqrt(n) {
            let number = ((Math.sqrt(n))|0),resultat,sqrt = Math.sqrt(n);
            resultat = ( number == sqrt)? true : false; 
            return resultat;
        }
        /**
         * 
         * @param {Number} a
         * @param {String} x 
         * @returns {String}
         */
        function write_a(a,x) {
            let resultat;
            if (a == 0) {
                resultat = "";
            } else if(a > 0) {
                    if (a == 1) {
                    resultat = "#"+x+"{^2}#";
                } else {
                    resultat = "#"+a+x+"{^2}#";
                }     
            } else if(a < 0) {
                    if (a == -1) {
                    resultat = "#-"+x+"{^2}#";
                } else {
                    resultat = "#-"+(-a)+x+"{^2}#";
                }
            } 
            return resultat;
        }
        /**
         * 
         * @param {Number} b
         * @param {String} v 
         * @returns {String}
         */
        function write_b(b,v) {
            let resultat;
            if (write_a() == "") {
                if (b == 0) {
                    resultat = "Erreur";
                } else if (b == 1) {
                    resultat = "#"+v+"#";
                } else if (b == -1) {
                    resultat = "#-"+v+"#";
                } else if(b > 0){
                    resultat = "#"+b+v+"#";
                } else if(b < 0) {
                    resultat = "#-"+(-b)+v+"#";
                }
            } else {
                if (b == 0) {
                    resultat = "";
                } else if (b == 1) {
                    resultat = "#+"+v+"#";
                } else if (b == -1) {
                    resultat = "#-"+v+"#";
                } else if(b > 0) {
                    resultat = "#+"+(b)+v+"#";
                } else if(b < 0) {
                    resultat = "#-"+(-b)+v+"#";
                }
            }
            return resultat;
        }
        /**
         * 
         * @param {Number} c 
         * @returns {String}
         */
        function write_c(c) {
            let resultat;
            if (write_b() == "Erreur") {
                resultat = "Erreur";
            } else if((write_b() == "")||(write_b() != 0)) {
                if (c > 0) {
                    resultat = "#+"+(c)+"#";
                } else if (c < 0) {
                    resultat = "#-"+(c)+"#";
                } else if (c == 0) {
                    resultat = "";
                }
            }
            return resultat;
        }
        /**
         * 
         * @param {Number} a 
         * @param {Number} b 
         * @param {Number} c 
         * @returns {String}
         */
        function writeDelta(a,b,c) {
            let delta;
            delta = "#"+b+"^2"+"-"+4+"\\times"+a+"\\times"+c+"#";
            return delta;
        }
        /**
         * 
         * @param {Number} a 
         * @param {Number} b 
         * @param {Number} c 
         * @returns {String}
         */
        function calDelta(a,b,c) {
            let su_delta;
            su_delta = "#"+b*b+"-"+4*a*c+"#";
            return su_delta;
        }
        /**
         * 
         * @param {Number} a 
         * @param {Number} b 
         * @param {Number} c 
         * @returns {Number}
         */
        function value_Delta(a,b,c) {
            let delta;
            delta = b*b-4*a*c;
            return delta;
        }
        function rac_Delta(a,b,c) {
            let delta,rac_delta,resultat;
            delta = b*b-4*a*c;
            rac_delta = Math.sqrt(delta);
            if (delta > 0) {
                
                if (perSqrt(delta)) {
                    resultat = rac_delta;    
                } else {
                    resultat = "\\sqrt{"+delta+"}";
                }

            } else if(delta < 0) {
                resultat = "";
            } else if (delta == 0) {
                resultat = rac_delta;
            }
            return resultat;
        }
        /**
         * 
         * @param {Number} a 
         * @param {Number} b 
         * @param {Number} c
         * @returns {String} 
         */
        function S1(a,b,c) {
            let x_1,x_0,resultat,tropen,trclose,tdopen,tdclose,decom,reste,sorti,srtf//sorti finale;
            let simpli = PGCD((PGCD(b,decomp(value_Delta(a,b,c)))),(2*a));
            decom = decomp(value_Delta(a,b,c));
            let denomi = (2*a)/simpli,deno;
            deno = (denomi == 1)? "" : denomi;
            let simplifi = PGCD((-(b)+rac_Delta(a,b,c)),(2*a));
            let write_f;
            write_f = ((2*a)/(simplifi) == 1)? ((-(b)+rac_Delta(a,b,c))/(simplifi)) : "=\\cfrac{"+(((-(b)+rac_Delta(a,b,c))/(simplifi))+"}{"+((2*a)/(simplifi)))+"}";
            reste = "\\sqrt{"+(value_Delta(a,b,c)/(decom*decom))+"}";
            sorti = (decom/simpli);
            srtf = (sorti == 1)? "" : sorti;
            tropen = "<tr>";
            trclose = "</tr>";
            tdopen = "<td>";
            tdclose = "</td>";
            let solution_f; 
            solution_f = (deno == "")? ((-b)/(simpli))+"+"+srtf+reste : "\\cfrac{"+((-b)/(simpli))+"+"+srtf+reste+"}{"+(deno)+"}";
            if (value_Delta(a,b,c) < 0) {
                resultat = "";
            } else if(value_Delta(a,b,c) == 0) {
                if (b > 0) {
                    x_0 = "-\\cfrac{"+b+"}{"+2*a+"}";   
                } else {
                    x_0 = "\\cfrac{"+(-(b))+"}{"+(2*a)+"}";
                }
                resultat = "#"+"{"+x_0+"}#";
            } else if (value_Delta(a,b,c) > 0) {
                if (perSqrt(value_Delta(a,b,c))) {
                x_1 = "\\cfrac{"+(-(b)+"+"+rac_Delta(a,b,c))+"}{"+(2+"\\times"+a)+"}"+"="+"\\cfrac{"+(-(b)+rac_Delta(a,b,c))+"}{"+(2*a)+"}"+"="+write_f;    
                } else {
                x_1 = "\\cfrac{"+(-(b)+"+"+decom+reste)+"}{"+(2*a)+"}"+"="+solution_f;
                }
                resultat = "#{"+x_1+"}#";
            } else {
                x_1 = "\\cfrac{"+("-"+(b))+"+"+rac_Delta(a,b,c)+"}{"+(2+"\\times"+a)+"}";
                resultat = "#{"+x_1+"}#";
            }
            return resultat;
        }
        /**
         * 
         * @param {Number} a 
         * @param {Number} b 
         * @param {Number} c
         * @returns {String} 
         */
        function S2(a,b,c) {
            let x_2,x_0,resultat,tropen,trclose,tdopen,tdclose,decom,reste,sorti,srtf//sorti finale;
            let simpli = PGCD((PGCD(b,decomp(value_Delta(a,b,c)))),(2*a));
            let simplifi = PGCD((-(b)-rac_Delta(a,b,c)),(2*a));
            let write_f;
            write_f = ((2*a)/(simplifi) == 1)? ((-(b)-rac_Delta(a,b,c))/(simplifi)) : "=\\cfrac{"+(((-(b)-rac_Delta(a,b,c))/(simplifi))+"}{"+((2*a)/(simplifi)))+"}";
            decom = decomp(value_Delta(a,b,c));
            let denomi = (2*a)/simpli,deno;
            deno = (denomi == 1)? "" : denomi;
            reste = "\\sqrt{"+(value_Delta(a,b,c)/(decom*decom))+"}";
            sorti = (decom/simpli);
            srtf = (sorti == 1)? "" : sorti;
            tropen = "<tr>";
            trclose = "</tr>";
            tdopen = "<td>";
            tdclose = "</td>";
            let solution_f; 
            solution_f = (deno == "")? ((-b)/(simpli))+"-"+srtf+reste : "\\cfrac{"+((-b)/(simpli))+"-"+srtf+reste+"}{"+(deno)+"}";
            if (value_Delta(a,b,c) < 0) {
                resultat = "";
            } else if(value_Delta(a,b,c) == 0) {
                if (b > 0) {
                    x_0 = "-\\cfrac{"+b+"}{"+2*a+"}";   
                } else {
                    x_0 = "\\cfrac{"+(-(b))+"}{"+(2*a)+"}";
                }
                resultat = "#"+"{"+x_0+"}#";
            } else if (value_Delta(a,b,c) > 0) {
                if (perSqrt(value_Delta(a,b,c))) {
                x_2 = "\\cfrac{"+(-(b)+"-"+rac_Delta(a,b,c))+"}{"+(2+"\\times"+a)+"}"+"="+"\\cfrac{"+(-(b)-rac_Delta(a,b,c))+"}{"+(2*a)+"}"+write_f;    
                } else {
                x_2 = "\\cfrac{"+(-(b)+"-"+decom+reste)+"}{"+(2*a)+"}"+"="+solution_f;
                }
                resultat = "#{"+x_2+"}#";
            } else {
                x_2 = "\\cfrac{"+("-"+(b))+"-"+rac_Delta(a,b,c)+"}{"+(2+"\\times"+a)+"}";
                resultat = "#{"+x_2+"}#";
            }
            return resultat;
        }
        /**
         * 
         * @param {Number} a 
         * @param {Number} b 
         * @param {Number} c 
         * @returns {String}
         */
        function Solution(a,b,c) {
            let x_1,x_2,x_0,resultat,tropen,trclose,tdopen,tdclose,decom,reste,sorti,srtf//sorti finale;
            let simpli = PGCD((PGCD(b,decomp(value_Delta(a,b,c)))),(2*a));
            decom = decomp(value_Delta(a,b,c));
            let denomi = (2*a)/simpli,deno;
            deno = (denomi == 1)? "" : denomi;
            reste = "\\sqrt{"+(value_Delta(a,b,c)/(decom*decom))+"}";
            sorti = (decom/simpli);
            srtf = (sorti == 1)? "" : sorti;
            let simplifi_1 = PGCD((-(b)+rac_Delta(a,b,c)),(2*a));
            let write_f_1;
            write_f_1 = ((2*a)/(simplifi_1) == 1)? ((-(b)+rac_Delta(a,b,c))/(simplifi_1)) : "\\cfrac{"+(((-(b)+rac_Delta(a,b,c))/(simplifi_1))+"}{"+((2*a)/(simplifi_1)))+"}";
            let simplifi_2 = PGCD((-(b)-rac_Delta(a,b,c)),(2*a));
            let write_f_2;
            write_f_2 = ((2*a)/(simplifi_2) == 1)? ((-(b)-rac_Delta(a,b,c))/(simplifi_2)) : "\\cfrac{"+(((-(b)-rac_Delta(a,b,c))/(simplifi_2))+"}{"+((2*a)/(simplifi_2)))+"}";
            let solution_f1,solution_f2; 
            solution_f1 = (deno == "")? ((-b)/(simpli))+"+"+srtf+reste : "\\cfrac{"+((-b)/(simpli))+"+"+srtf+reste+"}{"+(deno)+"}";
            solution_f2 = (deno == "")? ((-b)/(simpli))+"-"+srtf+reste : "\\cfrac{"+((-b)/(simpli))+"-"+srtf+reste+"}{"+(deno)+"}";
            let x_1_value,x_2_value; 
            x_1_value = (-(b)+rac_Delta(a,b,c))/2*a;
            x_2_value = (-(b)-rac_Delta(a,b,c))/2*a;
            if (value_Delta(a,b,c) < 0) {
                resultat = "#\\bigg\\{\\phi\\bigg\\}#";
            } else if(value_Delta(a,b,c) == 0) {
                if (b > 0) {
                    x_0 = "-\\cfrac{"+b+"}{"+2*a+"}";   
                } else {
                    x_0 = "\\cfrac{"+(-(b))+"}{"+(2*a)+"}";
                }
                resultat = "#"+"{"+x_0+"}#";
            } else if (value_Delta(a,b,c) > 0) {
                if (perSqrt(value_Delta(a,b,c))) {
                    x_1 = write_f_1;
                    x_2 = write_f_2;        
                } else {
                    x_1 = solution_f1;
                    x_2 = solution_f2;
                }
                resultat = (x_1_value > x_2_value) ? "#\\bigg\\{{"+x_2+";"+x_1+"}\\bigg\\}#" : "#\\bigg\\{{"+x_1+";"+x_2+"}\\bigg\\}#";
            } else {
                x_1 = "\\cfrac{"+("-"+(b))+"+"+rac_Delta(a,b,c)+"}{"+(2*a)+"}";
                x_2 = "\\cfrac{"+("-"+(b))+"-"+rac_Delta(a,b,c)+"}{"+(2*a)+"}";
                resultat = "#"+"\\bigg\\{"+x_1+";"+x_2+"}#";
            }
            return resultat;
        }
        /**
         * 
         * @param {Number} a 
         * @param {Number} b 
         * @param {Number} c 
         * @returns {String}
         */
        function secondD(f,x,a,b,c) {
            let total,write_Delta,value,caldelta,delta,write,open,close,tropen,tdopen,trclose,tdclose,resultat;
            let solution,s1,s2,decom = decomp(value_Delta(a,b,c));
            open = "<table style='border: none;'>";
            tropen = "<tr>";
            trclose = "</tr>";
            tdopen = "<td>";
            tdclose = "</td>";
            close = "</table>";
            afficher_delta = (perSqrt(value_Delta(a,b,c)) == true)? "" : "\\Rightarrow"+decom+"\\sqrt{"+(value_Delta(a,b,c)/(decom*decom))+"}";
            total = open+tropen+tdopen+"#"+f+"("+x+")#"+tdclose+tdopen+"#=#"+tdclose+tdopen+write_a(a,x)+write_b(b,x)+write_c(c)+tdclose+trclose;
            write_Delta = tropen+tdopen+"#\\Delta#"+tdclose+tdopen+"#=#"+tdclose+tdopen+writeDelta(a,b,c)+tdclose+trclose; 
            caldelta = tropen+tdopen+tdclose+tdopen+"#=#"+tdclose+tdopen+calDelta(a,b,c)+tdclose+trclose;
            value = tropen+tdopen+tdclose+tdopen+"#=#"+tdclose+tdopen+"#"+value_Delta(a,b,c)+"#"+tdclose+trclose;
            delta = tropen+tdopen+"#\\sqrt{\\Delta}#"+tdclose+tdopen+"#=#"+tdclose+tdopen+"#"+rac_Delta(a,b,c)+afficher_delta+"#"+tdclose+trclose;
            s1 = tropen+tdopen+"#"+x+"^{\'}#"+tdclose+tdopen+"#=#"+tdclose+tdopen+S1(a,b,c)+tdclose+trclose;
            s2 = tropen+tdopen+"#"+x+"^{\"}#"+tdclose+tdopen+"#=#"+tdclose+tdopen+S2(a,b,c)+tdclose+trclose;
            solution = tropen+tdopen+"#S_{"+f+"("+x+")}#"+tdclose+tdopen+"#=#"+tdclose+tdopen+Solution(a,b,c)+tdclose+trclose+close;
            resultat = (value_Delta(a,b,c) < 0) ? total+write_Delta+caldelta+value+solution: total+write_Delta+caldelta+value+delta+s1+s2+solution;
            return resultat;
        }      
        // function Prime() {
        //     var valeur = document.getElementById("resoud").value;
        //     let resultat;
        //     if (isNaN(valeur)) {
        //         resultat = "Veuillez choisir un nombre!";
        //     } else {
        //         var nombrePremier;
        //         nombrePremier = (prime(valeur)==true)? valeur+" est un nombre premier": valeur+" n'est pas un nombre premier";
        //         resultat = nombrePremier+"<br> Car nous avons "+Countdiviseur(valeur)+" diviseur commun de "+valeur+" tel que: "+diviseurCom(valeur);
        //         console.log(resultat.length)
        //     }
        //         // let i = 0;
        //         // function typeWriter() {
        //         //     if (i < resultat.length) {
        //         //       document.getElementById("demo").innerHTML += txt.charAt(i);
        //         //       i++;
        //         //       setTimeout(typeWriter, speed);
        //         //     }
        //         // }
        //         let txt = "je suis là!"
        //         let counttxt = txt.length;
        //         document.getElementById("eto_izy").innerHTML = txt.charAt(5);
        //         document.getElementById("merci").innerHTML = "Merci! de nous aider à évoluer plus!";  
        // }
var i = 0;
var nombrePremier;
var valeur = document.getElementById("test").value;

nombrePremier = (prime(valeur)==true)? valeur+" est un nombre premier": valeur+" n'est pas un nombre premier";
resultat = nombrePremier+"\nCar nous avons "+Countdiviseur(valeur)+" diviseur commun de "+valeur+" tel que: "+diviseurCom(valeur);
                
var txt = resultat;
var thanking = "Merci! de nous aider à évoluer plus!\nje suis";
var speed = 50;
document.getElementById("eto_izy").innerHTML = valeur;

function typeWriter() {
    alert(valeur);
//   if (i < txt.length) {
//     document.getElementById("eto_izy").innerHTML += txt.charAt(i);
//     document.getElementById("merci").innerHTML += thanking.charAt(i);
//     i++;
//     setTimeout(typeWriter, speed);
//   }
}
        function secondR() {
            let a = document.querySelector("#a").value;
            let b = document.querySelector("#b").value;
            let c = document.querySelector("#c").value;
            // Supposons que vous avez ajouté du contenu contenant des formules mathématiques dans #myContent
            var newContent = secondD("f","x",a,b,c);
            document.getElementById('eto_izy').innerHTML = newContent;

            // Après avoir modifié le contenu, appelez MathJax pour réanalyser le nouveau contenu
            MathJax.typesetPromise([document.getElementById('eto_izy')]);
        }
        function Perfect() {
            var valeur = document.getElementById("resoud").value;
            let resultat,i=0,speed=50;
            if (valeur == "") {
                resultat = "il n'y a rien! qui a été  écrit!veuillez choisir un nombre!";
            } else {
                let carr = new carreP(valeur);
                let result = carr.Rac(); 
                resultat = result;
            }
                document.getElementById("eto_izy").innerHTML = resultat;  
        }       