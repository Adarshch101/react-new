import React from 'react';
import './Product.css';
import Item from './Item';
import Card from './Card';
const Product = (props)=> {
    return (<div className ='products'>
        <Card >
        <Item name={props.items[0].name}
            age={props.items[0].age}
            add={props.items[0].add}
            dob={props.items[0].dob} />
        <Item name={props.items[1].name}
            age={props.items[1].age}
            add={props.items[1].add}
            dob={props.items[1].dob} />
        <Item name={props.items[2].name}
            age={props.items[2].age}
            add={props.items[2].add}
            dob={props.items[2].dob} />
        <Item name={props.items[3].name}
            age={props.items[3].age}
            add={props.items[3].add}
            dob={props.items[3].dob} />
    </Card>
    </div>);
}
export default Product;