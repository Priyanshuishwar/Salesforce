import { LightningElement } from 'lwc';

export default class Task2 extends LightningElement {
    fromData = {
    name : '',
    age  : '',
    email : '',
    ph : ''
    };
    eligibleusers = [];
    handleInputChange(event){
        const feild = event.target.name;
        // console.log(feild);
        const value = event.target.value;
        // console.log(value);

        this.fromData = {
            ...this.fromData,
            [feild] : value
        };
    }
    handleClick(){
        console.log(this.fromData.age);
        if(this.fromData.age > 18){
           const newUser = {
              id : Math.floor(Math.random() * 100000),
              name : this.fromData.name,
              age : this.fromData.age,
           };
           this.eligibleusers = [... this.eligibleusers, newUser];
           console.log(newUser);
        }
        console.log('I am here');
        this.fromData = {
            name : ' ',
            age : ' ',
            email : ' ',
            ph : ' '
        };
        console.log('all data are now empty');
    }
    handleClickId(event){
        const id = Number(event.target.name.id);
        const user = this.eligibleusers.find(item => this.item.id === id);
        try{
            console.log('All Done!!!');
            console.log(`Name : ${user.name} Age : ${user.age}`);
        }
        catch(error){
            console.log(error);
        }
    }
}
