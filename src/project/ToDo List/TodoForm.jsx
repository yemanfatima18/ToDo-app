import React, { useState } from 'react';

export const ToDoForm = ({onAddTodo}) =>{

    const[inputText, setInputText] = useState('');

    function handleInputChange(value){
    setInputText(value);

    }   
    
    const handleFormSubmit = (event) => {
        event.preventDefault();
        onAddTodo(inputText);
        setInputText('');
    } 

    return(
        <section className='form'>
                <form onSubmit={handleFormSubmit}>
                    <div className='input-container'>
                        <input type='text' className='todo-input' autoComplete='off' placeholder='Enter your task' value={inputText} onChange={(event) => handleInputChange(event.target.value)}></input>
                        <button type='submit' className='todo-btn'>Add Task</button>
                    </div>
                    {/* <div>
                        <button type='submit' className='todo-btn'>Add Task</button>
                    </div> */}
                </form>
            </section>
    )
}