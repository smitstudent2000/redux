import React, { useState } from 'react';
import Header from "../../components/header/header";
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, removeTodo, updateTodo } from '../../redux/reducers/todo-reducer/todo-reducer';

const HomeScreen = () => {

  const [todoInput, setTodoInput] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const [targetKey, setTargetKey] = useState('');

  const dispatch = useDispatch();

  const todoData = useSelector((states) => { return states.todoReducerState.todoItems });
  console.log('Todo states from redux: ', todoData);

  const addItemHandler = () => {
    dispatch(addTodo({ newItem: todoInput }));
    setTodoInput("");
  };


  const deleteItemHandler = (uid) => {
    // console.log('User id: ' , uid);
    dispatch(removeTodo(uid));
  };

  const handleEdit = (key, val) => {
    console.log('Key: ', key);
    setTodoInput(val);
    setIsEdit(true);
    setTargetKey(key);
  };

  const updateItemHandler = () => {
    dispatch(updateTodo({
      key: targetKey,
      updatedVal: todoInput
    }));
    setIsEdit(false);
    setTodoInput("");
    setTargetKey("");
  }

  console.log('React: ' , React);

  return (
    <>
      <Header screenTitle="Home" />

      <input
        type="text"
        placeholder='Write something...'
        value={todoInput}
        onChange={(e) => setTodoInput(e.target.value)}
      />
      {
        isEdit ? <button onClick={updateItemHandler}> Update Item </button>
          : <button onClick={addItemHandler}> Add Item </button>
      }

      <ul>
        {
          todoData?.map((i, index) => {
            return (
              <li key={index}>
                {i}
                <button onClick={() => deleteItemHandler(index)}> Delete Item </button>
                <button onClick={() => handleEdit(index, i)}> Edit Item </button>
              </li>
            )
          })
        }
      </ul>
    </>
  );
};

export default HomeScreen;