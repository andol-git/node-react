class DrinkMachine {
    constructor() {
        this.drinkCount = 0;
    }   

    serveDrink(size) {
        if(size === 'large') {
            console.log('Serving a large drink');
        }
    }   
}

module.exports = DrinkMachine;