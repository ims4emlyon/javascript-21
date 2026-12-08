// 1. déclarer les variables nécessaires

// 2. Créer une fonction qui se déclenche lorsque l'on click sur le bouton
// Dans cette fonction : 
// 3. Récupérer le texte de l'input et le stocker dans une variable
// 4. Créer une variable qui contient notre div checkbox
        `<div class="task">
            <input type="checkbox" class="checkbox">${VOTREVALEURINPUT}
        </div>`
// 5. ajouter la div dans le taskContainer, avec la méthode insertAdjacentHTML
// 6. Vider l'input
// 7. Créer une variable qui récupère la dernière checkbox. Indice : lastElementChild.querySelector(".checkbox")
// 8. Créer une variable qui récupère la checkbox et son texte : la div parent qui englobe. Indice : .parentElement
// 9. Déplacer les tâches si elles sont cochées. Indice : il faut écouter l'état de la dernière checkbox