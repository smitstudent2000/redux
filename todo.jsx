import React, { useState, useRef } from 'react';

const TodoAppReact = () => {

    const inputRef = useRef(null);

    const [todoInput, setTodoInput] = useState('');
    const [todoArr, setTodoArr] = useState([]);
    const [isEdit, setIsEdit] = useState(false);
    const [targetIndex, setTargetIndex] = useState('');

    const addItemHandler = () => {

        if (todoInput.trim().length < 1) {
            console.log(inputRef);
            inputRef.current.style.border = '2px solid red';
            // document.getElementById('input').style.border = '2px solid red';
            return;
        }

        const copyExistingData = [...todoArr];
        copyExistingData.push(todoInput);
        setTodoInput('');
        setTodoArr(copyExistingData);
    };

    const deleteItemHandler = (itemId) => {
        console.log('Item id: ', itemId);

        const copyExistingData = [...todoArr];
        copyExistingData.splice(itemId, 1);
        setTodoArr(copyExistingData);
        alert('Item deleted successfully');
    };

    const editItem = (itemId, preVal) => {
        // console.log('Item id: ', itemId);
        // console.log('Target item: ', preVal);

        setTodoInput(preVal);
        setTargetIndex(itemId);
        setIsEdit(true);
    };

    const updateItem = () => {
        const copyExistingData = [...todoArr];
        copyExistingData.splice(targetIndex, 1, todoInput);
        setTodoArr(copyExistingData);
        setTargetIndex('');
        setTodoInput('');
        setIsEdit(false);
    };

    const cancelUpdate = () => {
        setTodoInput('');
        setTargetIndex('');
        setIsEdit(false);
    };

    return (
        <div>
            <h1> Todo List App React JS </h1>

            <input
                ref={inputRef}
                type="text"
                value={todoInput}
                onChange={(e) => {
                    setTodoInput(e.target.value)
                }}
                style={{ outline: 0 }}
            />
            {
                isEdit ?
                    <div>
                        <button onClick={updateItem}> Update Item </button>
                        <button onClick={cancelUpdate}> Cancel Item </button>
                    </div>
                    :
                    <div>
                        <button onClick={addItemHandler}> Add Item </button>
                        <button onClick={() => setTodoArr([])}> Delete All </button>
                    </div>
            }

            <ul>
                {
                    todoArr.map((item, index) => {
                        // console.log(item, index);
                        return (
                            <li key={index}>
                                {item}
                                <button onClick={() => deleteItemHandler(index)}> Delete Item </button>
                                <button onClick={() => editItem(index, item)}> Edit Item </button>
                            </li>
                        );
                    })
                }
            </ul>

            {/* <h2> {`Live preview: ${todoInput}`} </h2> */}
        </div>
    );
};

export default TodoAppReact;