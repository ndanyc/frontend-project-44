import readlineSync from 'readline-sync'

const brainCalc = () => {
    console.log('Welcome to the Brain Games!');
    const name = readlineSync.question('May I have your name? ');
    console.log(`Hello, ${name}!`);
    console.log('What is the result of the expression?');

    let correctAnswers = 0;
    let rounds = 3;

    for(let i = 0; i < rounds; i++) {
    }

}

export default brainCalc;