question = [
    ["1-Soit 𝑓(𝑥)=3𝑥3−5𝑥2+2𝑥−7. Quelle est la dérivée de f ?","A.9𝑥2−10𝑥+29x2−10x+2","B. 6𝑥2−10𝑥+26x2−10x+2","C. 3𝑥2−5𝑥+23x2−5x+2","D. 9𝑥3−10𝑥2+2𝑥9x3−10x2+2x"],
    ["2-La primitive de 𝑓(𝑥)=4𝑥3f(x)=4x est :","A. 𝑥4+𝐶x4+C","B. 𝑥3+𝐶x3+C","C. 𝑥2+𝐶x2+C","D. 4÷3x𝑥³+C"],
    ["3-Résoudre l’équation 𝑒2𝑥=5e2x=5.","A. 𝑥=ln⁡(5)x=ln(5)","B. 𝑥=2ln⁡(5)x=2ln(5)","C. 𝑥=ln⁡(5)÷2​","D. 𝑥=ln⁡(5÷2)"],
    ["4-Soit 𝑓(𝑥)=ln(𝑥2)f(x)=ln(x2). Quelle est la dérivée 𝑓′(𝑥)f′(x) ?","A. 2÷𝑥","B. 1÷2𝑥","C. 1÷𝑥²","D. 2𝑥"],
    ["5-Résoudre (𝑥−3)(2𝑥+1)=0(x−3)(2x+1)=0.","A. {−1,3}","B. {−1÷2,3}","C. {1,−3}","D. {−1÷2,−3}"],
];
console.log(question[0][0])

const quiz = document.getElementById("quiz")
quiz.addEventListener("click", changePage);

function changePage(quiz){
    quiz.innerHTML = `
    <section class="quiz" id="quiz">
        <h1 id="quiz" class="p-5">Quiz</h1>
        <div class="w-full flex justify-center p-">
            <h3 class="pt-10 font-serif font-medium w-lg text-center">${question[0][0]}</h3>
        </div>
        <div class="grid gird grid-cols-2 justify-items-center gap-x-10 gap-y-10 p-9">
            <div class="text-white bg-yellow-300 hover:bg-yellow-400 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-80">yellow</div>
            <div class="text-white bg-yellow-300 hover:bg-yellow-400 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-80">yellow</div>
            <div class="text-white bg-yellow-300 hover:bg-yellow-400 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-80">yellow</div>
            <div class="text-white bg-yellow-300 hover:bg-yellow-400 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-80">yellow</div>
        </div>
        <div class="flex gap-x-150 gap-y-10 justify-center pt-20">
            <button type="button" class="text-white bg-cyan-500 hover:bg-cyan-600 focus:ring-4 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-40">Précédent</button>
            <button class="text-white bg-cyan-500 hover:bg-cyan-600 focus:ring-4 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-40">Suivant</button>
        </div>
    </section>
`;
}







