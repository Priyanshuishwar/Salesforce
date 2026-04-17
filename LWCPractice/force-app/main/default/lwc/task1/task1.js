import { LightningElement } from 'lwc';

export default class Task1 extends LightningElement {
    name = '';
    // showName = '';
    nameList = [];
    handleInputChange(event){
        this.name = event.target.value;
    }
    handleClick(){
        if(this.name){
            const newItem = {
                id: Date.now(),
                value: this.name
            };
        this.nameList = [...this.nameList,newItem];
        if(this.nameList.length > 10){
            this.nameList = this.nameList.slice(-10);
        }
        this.name = ' ';
    }
}

    deleteName(event){
        const idtoDelete = Number(event.target.dataset.id);
        this.nameList = this.nameList.filter(item => item.id !== idtoDelete);
    }
}

