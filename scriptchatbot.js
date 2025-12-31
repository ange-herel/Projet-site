
             let oldinput="",phone;
            let name ,nameproducts , validation,status,commande,quantite1,elementdutableau;
             let numero1;
             let container=document.querySelector(".container");
             let button1=document.getElementById("button1");
            /*function chatbot(input){
                let output="";
                let data;
                let datecreation;
                let unique;
                let oldname;
                input=input.toLowerCase();
                console.log("anciennne entrée : ",oldinput ,"nouvelle entrée : ",input);
                console.log("quantite: ", quantite);
                if(input.includes("hello") || input.includes("hi")){
                    output="Hello ,nice to meet you ! choose among this options :<br> 1-command <br> 2-edit <br> 0-annuler";
                }
                else if((input.includes("1")|| input.includes("commandes") )&& oldinput==""){
                    output="-----INFORMATION COMMAND-----------<br> c- consulter products<br> d- effectuer commande<br> a- annuler";
                     oldinput="1";
                    console.log("ancienne entrée :",oldinput);
                }
                else if((input.includes("2") || input.includes("edit") )&& oldinput=="" && quantite!==""){
                     output="-----EDITION COMMANDE Information-----------<br> c- modifier produits <br> a- annuler";
                     oldinput="2";
                    console.log("ancienne entrée :",oldinput);
                }
                else if (input.includes("0") ){
                    output="";
                }
                if(oldinput=="2" && input.includes("c")){
                    output="Quel informations vouliez vous changer (produits,nom,numéro téléphone): ";
                }
                else if(oldinput=="2" && input.includes("nom")){
                    output="Enter your name edited: ";
                    name="edited";
                }
                else if(oldinput=="2" && name=="edited"){
                    name=document.getElementById("input").value;
                    oldname=localStorage.getItem("utilisateurencours");
                    data=JSON.parse(localStorage.getItem("donneecommande"));
                    data.forEach(function(element){
                        if(element["nom"]==oldname)
                      {
                            element["nom"]=name;
                            oldname=name;
                         }
                    })
                    localStorage.setItem("donneecommande",JSON.stringify(data));
                    output="modification réussi <br>";
                    oldinput="";
                    name="";
                }
                else if (oldinput=="2" && input.includes("numéro téléphone")){
                   output="Enter your phone edited: ";
                    numero="edited";
                }
                      else if(oldinput=="2" && numero=="edited"){
                    numero=document.getElementById("input").value;
                    oldname=localStorage.getItem("utilisateurencours");
                    console.log("utilisateur courant : ",oldname,"numero telephone :",numero);
                    data=JSON.parse(localStorage.getItem("donneecommande"));
                    data.forEach(function(element){
                        if(element["nom"]==oldname)
                      {
                            element["numero"]=numero;
                         }
                    })
                    localStorage.setItem("donneecommande",JSON.stringify(data));
                    output="modification réussi <br>";
                    oldinput="";
                    numero="";
                }
                       else if (oldinput=="2" && input.includes("produits")){
                   output="Enter your new name products: ";
                    nameproducts="edited";
                }
                      else if(oldinput=="2" &&  nameproducts=="edited"){
                     nameproducts=document.getElementById("input").value;
                    oldname=localStorage.getItem("utilisateurencours");
                    data=JSON.parse(localStorage.getItem("donneecommande"));
                    data.forEach(function(element){
                        if(element["nom"]==oldname)
                      {
                            element["produits"]=nameproducts;
                         }
                    })
                    localStorage.setItem("donneecommande",JSON.stringify(data));
                    output="modification réussi <br>";
                    oldinput="";
                    numero="";
                }
                
                 else if(oldinput=="1" && input.includes("c")){
                     data=JSON.parse(localStorage.getItem("donneeProduits"));
                    console.log("donnee de produits : ",data);
                    data.forEach(element => {
                          output+=`<br> ------PRODUIT-------------- <br> nom produit : ${element["nom"]} <br> prix : ${element["prix"]} <br> stock : ${element["stock"]}`;
                    });
                    oldinput="";
                }
                 else if(oldinput=="1" && input.includes("d") ){
                    let data=JSON.parse(localStorage.getItem("donneeProduits"));
                    console.log("donnee de produits : ",data);
                    oldinput=input;
                    output=" Entrer votre nom : <br>";
                    name="commande";
                }
                else if(name=="commande"){
                    name=document.getElementById("input").value;
                    localStorage.setItem("utilisateurencours",name);
                    console.log("le nom : ",name);
                    output=`nice to meet ${name} please enter the name of products amongs this producs <br>`;
                     data=JSON.parse(localStorage.getItem("donneeProduits"));
                     data.forEach(element => {
                          output+=`<br> ------PRODUIT-------------- <br> nom du produit: ${element["nom"]} <br> prix : ${element["prix"]} <br> stock : ${element["stock"]} <br><br>Enter le nom du produit : `;
                    });
                    nameproducts=" ";

                }
                else if (nameproducts==" "){
                    nameproducts=document.getElementById("input").value;
                    console.log("le nom  du produits: ",nameproducts);
                     data=JSON.parse(localStorage.getItem("donneeProduits"));
                     data.forEach(element => {
                          if(nameproducts==element["nom"] && element["stock"]>0){
                              output="<br> Produit disponible <br>  Enter quantity products you have need : <br>";
                              quantite=" ";
                          }
                          
                    });
                }
               else if (quantite==" "){
                   quantite=document.getElementById("input").value;
                    console.log("la quantite  du produits: ",quantite);
                     data=JSON.parse(localStorage.getItem("donneeProduits"));
                     data.forEach(element => {
                          if(nameproducts==element["nom"] && element["stock"]>0){
                              output="<br>enter your number phone  : <br>";
                              numero="";
                          }
                          
                    });

               }
               else if(numero==" "){
                  numero=document.getElementById("input").value;
                  console.log("le numero  du client: ",numero);
                  data=JSON.parse(localStorage.getItem("donneeProduits"));
                   data.forEach(element => {
                          if(nameproducts==element["nom"] && element["stock"]>0){
                              output="<br>Do you want validate the command: <br>";
                              validation=" ";
                              element["stock"]=element["stock"]-1;
                              elementdutableau=element;
                          }
                          
                    });
                    localStorage.setItem("donneeProduits",JSON.stringify(data));

               }
                else if(validation==" "){
                    validation=document.getElementById("input").value;
                    console.log("validation commande :",validation);
                    if(validation=="oui" || validation=="yes"){
                         output="<a href='https://noncredulous-crawly-digna.ngrok-free.dev/projetsite/commande.html'>Lien vers le dashboard</a>";
                          Swal.fire({
                            title: "COMMANDE Enregistré",
                             text: "En cours livraison",
                            icon: "success"
                                      });
            datecreation=new Date();
            unique = Date.now() + Math.floor(Math.random() * 1000);
                 data1=JSON.parse(localStorage.getItem("donneecommande"));
            if(!data1){
                data1=[];
            }
             data1.push(
                    {
                        nom:name,
                        type:elementdutableau["categorie"],
                        produit:elementdutableau["nom"],
                        quantite:quantite,
                        numero:numero,
                        date:datecreation,
                        id:unique
                    }
                );
                console.log("tableau crée : ",data1);
               localStorage.setItem("donneecommande",JSON.stringify(data1));
                                      
                    }
                    numero="";
                    quantite="";
                    name="";
                    oldinput="";
                }
                return output;
            }*/
           button1.addEventListener("click",function(){
                  container.style.display="flex";
           })
            function creercommandes(elementdutableau){
            let datecreation=new Date();
            let unique = Date.now() + Math.floor(Math.random() * 1000);
            data1=JSON.parse(localStorage.getItem("donneecommande"));
            if(!data1){
                data1=[];
            }
             data1.push(
                    {
                        nom:name,
                        type:elementdutableau["categorie"],
                        produit:elementdutableau["nom"],
                        quantite:quantite1,
                        numero:numero,
                        date:datecreation,
                        id:unique
                    }
                );
                console.log("tableau crée : ",data1);
               localStorage.setItem("donneecommande",JSON.stringify(data1));
               localStorage.setItem("idcurrentuser",unique);
            }
            
            function chatbot(input){
                let output="";
                let data;
                let datecreation;
                let unique;
                let oldname;
                input=input.toLowerCase();
                console.log("anciennne entrée : ",oldinput ,"nouvelle entrée : ",input);
                console.log("quantite: ", quantite);
                if(input.includes("hello") || input.includes("hi")){
                    output="😊😊😊😊nice to meet you ! choose among this options :<br> commandes <br> edit <br> annuler";
                }
                else if((input=="commandes" ) ){
                    output="<h1>INFORMATION COMMAND</h1><br>  consulter products<br>  effectuer commandes <br> delete commandes <br>  annuler";
                    console.log("ancienne entrée :",oldinput);
                }
		   else if (input.includes("consulter products")){
    			        data=JSON.parse(localStorage.getItem("donneeProduits"));
                    console.log("donnee de produits : ",data);
                    data.forEach(element => {
                          output+=`<img src="${element["image"]}"> <br><br><br>  <br> nom produit : ${element["nom"]} <br> prix : ${element["prix"]} <br> stock : ${element["stock"]} <br> <br> `;
                    });
		}
		else if(input=="effectuer commandes"){
 			let data=JSON.parse(localStorage.getItem("donneeProduits"));
                    console.log("donnee de produits : ",data);
                    oldinput="name";
                    output=" Entrer votre nom : <br>";
		}
        else if(input=="delete"){
            let data=JSON.parse(localStorage.getItem("donneecommande"));
            let uniq=JSON.parse(localStorage.getItem("idcurrentuser"));
            if(data){
                data=data.filter(value=>value.id!==uniq);
                console.log("suppression possible");
                localStorage.setItem("donneecommande",JSON.stringify(data));
                  Swal.fire({
                            title: "Annulation commande",
                             text: "",
                            icon: "success"
                                      });
                localStorage.removeItem("idcurrentuser");
                
            }
            else{
                output="commande inexistante Aucune annulation";
            }
            
        }
        else if(input=="edit"){
            output="what kind information would you want to edit ? (name,products,quantity,numberphone):"
            oldinput="edit";
        }
		else if(oldinput=="name"){
			       name=document.getElementById("input").value;
                    localStorage.setItem("utilisateurencours",name);
                    console.log("le nom : ",name);
                    output=`nice to meet ${name} please enter the name of products amongs this producs <br>`;
                     data=JSON.parse(localStorage.getItem("donneeProduits"));
                     data.forEach(element => {
                          output+=`<br> ------PRODUIT-------------- <br> nom du produit: ${element["nom"]} <br> prix : ${element["prix"]} <br> stock : ${element["stock"]} <br><br>Enter le nom du produit : `;
                    });
                   oldinput="nomproduit";
            }
        else if(oldinput=="nomproduit"){
                nameproducts=document.getElementById("input").value;
                    console.log("le nom  du produits: ",nameproducts);
                     data=JSON.parse(localStorage.getItem("donneeProduits"));
                     data.forEach(element => {
                          if(nameproducts==element["nom"] && element["stock"]>0){
                              output="<br> Produit disponible <br>  Enter quantity products you have need : <br>";
                              oldinput="quantity";
                          }
                          
                    });
        }
        else if(oldinput=="quantity"){
                    quantite=document.getElementById("input").value;
                    console.log("la quantite  du produits: ",quantite);
                     data=JSON.parse(localStorage.getItem("donneeProduits"));
                     data.forEach(element => {
                          if(nameproducts==element["nom"] && element["stock"]>0){
                              output="<br>enter your number phone  : <br>";
                              numero="";
                              oldinput="numero";
                          }
                          else {
                            output="STOCK INSUFFISSANT";
                            console.log("element stocker : ",element["stock"]);
                          }
                          
                    });
        }
        else if (oldinput=="numero"){
                   numero1=document.getElementById("input").value;
                  console.log("le numero  du client: ",numero);
                  data=JSON.parse(localStorage.getItem("donneeProduits"));
                   data.forEach(element => {
                          if(nameproducts==element["nom"] && element["stock"]>0){
                              output="<br>Do you want validate the command: <br>";
                              validation=" ";
                              element["stock"]=element["stock"]-1;
                              elementdutableau=element;
                              oldinput="validation";
                          }
                          
                    });
                    localStorage.setItem("donneeProduits",JSON.stringify(data));
        }
        else if (oldinput=="validation"){
                    let creertableau;
                      validation=document.getElementById("input").value;
                    console.log("validation commande :",validation);
                    if(validation=="oui" || validation=="yes"){
                         output="<a href='https://noncredulous-crawly-digna.ngrok-free.dev/projetsite/commande.html'>Lien vers le dashboard</a>";
                       creercommandes(elementdutableau);
                           Swal.fire({
                            title: "COMMANDE Enregistré",
                             text: "En cours livraison",
                            icon: "success"
                                      });
                                      
                    }
                    numero1="";
                    quantite1="";
                    name="";
                    unique="";
                    nameproducts="";
                    oldinput="";
                }
            else if(oldinput=="edit" && input=="name"){
                    output="Modify your name : ";
                    oldinput="editname";
            }
            else if (oldinput=="editname" ){
                name=document.getElementById("input").value;
                oldname=localStorage.getItem("utilisateurencours");
                console.log("utilisateur courant : ",oldname);
                data=JSON.parse(localStorage.getItem("donneecommande"));
                data.forEach(function (element){
                        if(element["nom"]==oldname){
                            element["nom"]=name;
                            console.log("l'élement : ",element["nom"]);
                        }
                });
                localStorage.setItem("utilisateurencours",name);
                localStorage.setItem("donneecommande",JSON.stringify(data));
                name="";
                oldinput="";
                output="Modification réussi";
            }
             else if(oldinput=="edit" && input=="quantity"){
                    output="Modify the quantity of your command : ";
                    oldinput="editquantity";
            }
            else if (oldinput=="editquantity" ){
                quantity=document.getElementById("input").value;
                oldname=localStorage.getItem("utilisateurencours");
                data=JSON.parse(localStorage.getItem("donneecommande"));
                data.forEach(function (element){
                        if(element["nom"]==oldname){
                            element["quantite"]=quantity;
                        }
                });
                localStorage.setItem("donneecommande",JSON.stringify(data));
                quantity="";
                oldinput="";
                output="Modification réussi";
            }
            else if(oldinput=="edit" && input=="name products"){
                    output="Modify the name products : ";
                    oldinput="editproducts";
            }
            else if (oldinput=="editproducts"){
                nameproducts=document.getElementById("input").value;
                oldname=localStorage.getItem("utilisateurencours");
                data=JSON.parse(localStorage.getItem("donneecommande"));
                data.forEach(function (element){
                        if(element["nom"]==oldname){
                            element["produit"]=nameproducts;
                        }
                });
                oldinput="";
                localStorage.setItem("donneecommande",JSON.stringify(data));
                output="Modification réussi";
            }      

            
            else if(oldinput=="edit" && input=="number phone"){
                    output="Modify your phone number : ";
                    oldinput="editphone";
            }
            else if (oldinput=="editphone"){
                phone=document.getElementById("input").value;
                oldname=localStorage.getItem("utilisateurencours");
                data=JSON.parse(localStorage.getItem("donneecommande"));
                data.forEach(function (element){
                        if(element["nom"]==oldname){
                            element["numero"]=phone;
                        }
                });
                oldinput="";
                localStorage.setItem("donneecommande",JSON.stringify(data));
                output="Modification réussi";
            }
                     return output;
        }
               
   
            function displayUserMessage(message){
                let chat = document.getElementById("chat");
                let usermessage=document.createElement("div");
                usermessage.classList.add("message");
                usermessage.classList.add("user");
                let userAvatar=document.createElement("div");
                userAvatar.classList.add("avatar");
                let usertext=document.createElement("div");
                usertext.classList.add("text");
                usertext.innerHTML=message;
                usermessage.appendChild(userAvatar);
                usermessage.appendChild(usertext);
                chat.appendChild(usermessage);
                chat.scrollTop=chat.scrollHeight;
            }
            function displayBotMessage(message){
               let chat = document.getElementById("chat");
                let botmessage=document.createElement("div");
                botmessage.classList.add("message");
                botmessage.classList.add("bo");
                let botAvatar=document.createElement("div");
                botAvatar.classList.add("avatar");
                let bottext=document.createElement("div");
                bottext.classList.add("text");
                bottext.innerHTML=message;
                botmessage.appendChild(botAvatar);
                botmessage.appendChild(bottext);
                chat.appendChild(botmessage);
                chat.scrollTop=chat.scrollHeight;

            }
          function sendMessage(){
            let input=document.getElementById("input").value;
            if(input){
                displayUserMessage(input);
                let output=chatbot(input);
                setTimeout(function(){
                    displayBotMessage(output);

                },1000);
                document.getElementById("input").value="";
            }
          }
          document.getElementById("button").addEventListener("click",sendMessage);
          document.getElementById("input").addEventListener("keypress",function(event){
            if(event.key === "Enter"){
                sendMessage();
            }

          });
