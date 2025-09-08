import React from 'react';
import './Item.css';
import Itemdob from './Itemdob';
import Card from './Card';
import { useState } from 'react';
const Item = (props)=> {
    const [name,setName] = useState(props.name);
    const age = props.age;
    const add = props.add;
    function changeName(){
        setName("Hello mera Bachha kya kr rha hai tm");
        console.log("button clicked");
    }
    return (<Card >
        <Itemdob dob={props.dob}></Itemdob>
        <div className='Item'>
            <span>{add}</span>
            <span>{age}</span>
        </div>
        <div className='Item2'>
        <h2 className='heading'>{name}</h2>
        <button className='button' onClick={changeName}>Click Me</button>
        </div>
    </Card>);
}
export default Item;