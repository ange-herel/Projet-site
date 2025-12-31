     let boutton=document.getElementById("ajoututilisateur");
     let formu=document.getElementById("modal");
     let fermformu=document.getElementById("fermer");
     let form=document.getElementById("formulaire");
     let typeprod=document.getElementById("typeprod");
     let nom=document.getElementById("nom");
     let quantite=document.getElementById("quantite");
     let produit=document.getElementById("produit");
     let numero=document.getElementById("numero");
     let message1=document.getElementById("nomerror");
     let message2=document.getElementById("quantiterror");
     let messsage3=document.getElementById("proderror");
     let message4=document.getElementById("numerorror");
      let nvbru=0,temp;
     let datecreation;
     let nombreUserspage;
     function creation(e){
         let unique;
        console.log("creation commande en cours ");
        e.preventDefault();
        if(!produit.value){
             message3.innerHTML="<i style='color:red;'>Champ Vide</i>";     
        }
        if(!nom.value){
            message1.innerHTML="<i style='color:red;'>Champ Vide</i>";     
        }
        if(!numero.value){
                message2.innerHTML="<i style='color:red;'>Champ Vide</i>";     
        }
        if(!quantite.value){
                    message4.innerHTML="<i style='color:red;'>Champ Vide</i>";     
        }
           if(produit.value && numero.value && quantite.value && typeprod.value){
                datecreation=new Date();
            unique = Date.now() + Math.floor(Math.random() * 1000);
            console.log(unique);
                    temp=localStorage.getItem("anciencommande");
                    if(!temp)
                    {
                        localStorage.setItem("anciencommande",0);
                        localStorage.setItem("nouveaucommande",1);
                        localStorage.setItem("nombreCommandepasse",1);
        
                    }
                    else{
                        nvbru=localStorage.getItem("nouveaucommande");
                        nombreUserspage=localStorage.getItem("nombreCommandepasse");
                        nombreUserspage=parseInt(nombreUserspage);
                        nombreUserspage=nombreUserspage+1;
                        localStorage.setItem("nombreCommandepasse",nombreUserspage);
                        nvbru=parseInt(nvbru);
                        localStorage.setItem("anciencommande",nvbru);
                        localStorage.setItem("nouveaucommande",nvbru+1);
                    }
                    Swal.fire({
  title: "COMMANDE",
  text: "Enregistré",
  icon: "success"
});
                
            };
            let data;
            data=JSON.parse(localStorage.getItem("donneecommande"));
            if(!data){
                data=[];
            }
             data.push(
                    {
                        nom:nom.value,
                        type:typeprod.value,
                        produit:produit.value,
                        quantite:quantite.value,
                        numero:numero.value,
                        date:datecreation,
                        id:unique
                    }
                );
                console.log("tableau crée : ",data);
               localStorage.setItem("donneecommande",JSON.stringify(data));
               form.reset();
     }
          boutton.addEventListener('click',function(){
               formu.style.display=" flex";
               formu.style.gap="60px";
     });
     fermformu.addEventListener('click',function(){
                 formu.style.display="none"; 
     });
     form.addEventListener('submit',creation);