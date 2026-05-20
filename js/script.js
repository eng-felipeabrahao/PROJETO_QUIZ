/* 

# ✅ **Gabarito**

1. B
2. B
3. C
4. B
5. C
6. A
7. C
8. B
9. A
10. B
11. C
12. C
13. C
14. C
15. B
16. B
17. B
18. A
19. C
20. C


*/

const form = document.querySelector('.quiz-form');
const correctAnswers = ['B', 'B', 'C', 'B', 'C', 'A', 'C', 'B', 'A', 'B', 'C', 'C', 'C', 'C', 'B', 'B', 'B', 'A', 'C', 'C'];
const wrapper = document.querySelector('.wrapper');
const finalScore = document.querySelector('.final-score');
const userCorrectAnswers = document.querySelector('#user-correct-answers');
const userIncorrectAnswers = document.querySelector('#user-incorrect-answers');

let score = 0;
const answer = [];

const getUserAnswers = () => {
    let userAnswers = [];

    correctAnswers.forEach((_, index) => {
        if (form[`inputQuestion${index + 1}`].value === correctAnswers[index]) {
            score += 5;
            answer[index] = index + 1;
        } else {
            answer[index] = null;
        }
    });
    return userAnswers;
};

const showFinalScore = () => {
    scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
    });
    wrapper.style.display = 'block';
};


const animateFinalScore = () => {
    let counter = 0;

    const timer = setInterval(() => {
        if (counter === score) {
            clearInterval(timer);
        }

        finalScore.textContent = `${counter++}%`;
    }, 30);
};

const showCorrectAnswers = () => {
    userCorrectAnswers.querySelector('span').textContent = answer.filter(value => value !== null).join('-');
    userIncorrectAnswers.querySelector('span').textContent = answer
        .map((value, index) => value === null && index + 1)
        .filter(Boolean)
        .join(' - '); 
    userCorrectAnswers.classList.remove('d-none');
    userIncorrectAnswers.classList.remove('d-none');
};


form.addEventListener('submit', event => {

    event.preventDefault();

    getUserAnswers();

    showFinalScore();

    animateFinalScore();
});