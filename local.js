const savedData = localStorage.getItem("papa");

console.log(savedData);
const datas = JSON.parse(savedData);

console.log(datas);

console.log(savedData)
// const apa = document.querySelectorAll('.article');

// apa[0].addEventListener('click', () => {

//      const filters = savedData.filter(ch => ch.category === "Aromatique") ;
//      console.log(filters)
//     apa.forEach((article, index) => {
//         if (index !== 0 ) {
//             article.style.backgroundColor = 'red';
//         }
//     });
// });