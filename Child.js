import React, { Component } from 'react';
import './Child.css';

class Child extends Component {
    render() {
        return (
            <div className="child">
                <img src={"logo192.png"} alt="child" className="myimage"/>
                <p>Name : {this.props.name}</p>
                <p>Age : {this.props.age}</p>
            </div>
        );
    }
}

export default Child;
