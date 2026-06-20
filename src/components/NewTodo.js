import React,{useState} from 'react'

const NewTodo = ({onAddTodo}) => {
    const [todo, setTodo] = useState({title:"",description:""});
    const {title,description} = todo;

    const handleChange = (e) => {
        const name = e.target.name;
        setTodo((oldTodo)=>{
            return{...oldTodo,[name]:e.target.value}
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddTodo(todo);
        setTodo({title:"",description:""})
        console.log(todo);
        
        
    }
  return (
    <div className='form'>
      <form onSubmit={handleSubmit}>
        <div className='form-field'>
            <label htmlFor="title">Title : </label>
            <input
             type="text"
             id='title'
             name='title'
             value={title}
             onChange={handleChange}
             />
        </div>
        <div className='form-field'>
            <label htmlFor="desc">Description :</label>
            <textarea
             type="text"
             id="desc"
             name='description'
             value={description}
             onChange={handleChange}
             />
        </div>
        <button>Add todo</button>
      </form>
    </div>
  )
}

export default NewTodo
