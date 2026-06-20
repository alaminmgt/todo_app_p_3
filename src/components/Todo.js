import React from 'react'

const Todo = (props) => {
    const {title,description} = props.todo;
    const {id} = props;

    const hadleDelete = (id) => {
      props.onRemoveTodo(id);
      
    }
  return (
    <div>
      <article className='todo'>
        <div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
        <button className='btn' onClick={()=>{hadleDelete(id)}}>
            <i class="fa-solid fa-trash fa-2x"></i>
        </button>
      </article>
    </div>
  )
}

export default Todo
