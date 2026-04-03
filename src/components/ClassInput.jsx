/* eslint-disable react/destructuring-assignment */
import React, { Component } from "react";
import Count from "./Count.jsx";

class ClassInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: [
        {
          item: "Just some demo tasks",
          edit: "",
          editing: false,
          id: crypto.randomUUID(),
        },
        {
          item: "As an example",
          edit: "",
          editing: false,
          id: crypto.randomUUID(),
        },
      ],
      inputVal: "",
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.renderTodo = this.renderTodo.bind(this);
    this.renderEditTodo = this.renderEditTodo.bind(this);
    this.handleEditTodoChange = this.handleEditTodoChange.bind(this);
    this.handleResubmit = this.handleResubmit.bind(this);
    this.handleEdit = this.handleEdit.bind(this);
  }

  handleInputChange(e) {
    this.setState((state) => ({
      ...state,
      inputVal: e.target.value,
    }));
  }

  handleSubmit(e) {
    e.preventDefault();
    const newTodo = {
      item: this.state.inputVal,
      edit: "",
      editing: false,
      id: crypto.randomUUID(),
    };
    this.setState((state) => ({
      todos: [...state.todos, newTodo],
      inputVal: "",
    }));
  }

  handleDelete(e, todoToDelete) {
    e.preventDefault();
    let newTodos = this.state.todos.filter((todo) => todo !== todoToDelete);
    this.setState((state) => ({
      ...state,
      todos: newTodos,
    }));
  }

  renderTodo(todo) {
    if (todo.editing) {
      return this.renderEditTodo(todo);
    }
    return (
      <li key={todo.id}>
        {todo.item}
        <button onClick={(e) => this.handleDelete(e, todo)}>Delete</button>
        <button onClick={(e) => this.handleEdit(e, todo)}>Edit</button>
      </li>
    );
  }

  handleEdit(e, currentTodo) {
    e.preventDefault();
    const newTodos = this.state.todos.map((todo) => {
      if (todo === currentTodo) {
        return {
          ...todo,
          editing: true,
        };
      }
      return todo;
    });
    this.setState((state) => ({
      ...state,
      todos: newTodos,
    }));
  }

  renderEditTodo(todo) {
    return (
      <li>
        <label htmlFor="edit-entry">Edit task: </label>
        <input
          type="text"
          name="edit-entry"
          value={todo.edit}
          onChange={(e) => this.handleEditTodoChange(e, todo)}
        />
        <button onClick={(e) => this.handleResubmit(e, todo)}>Resubmit</button>
      </li>
    );
  }

  handleResubmit(e, todoToEdit) {
    e.preventDefault();

    const newTodos = this.state.todos.map((todo) => {
      if (todo === todoToEdit) {
        return {
          item: todoToEdit.edit,
          edit: "",
          editing: false,
          id: todoToEdit.id,
        };
      }
      return todo;
    });

    this.setState((state) => ({
      ...state,
      todos: [...newTodos],
    }));
  }

  handleEditTodoChange(e, todoToEdit) {
    e.preventDefault();
    const newTodos = this.state.todos.map((todo) => {
      if (todo === todoToEdit) {
        return {
          item: todo.item,
          edit: e.target.value,
          editing: true,
          id: todoToEdit.id,
        };
      }
      return todo;
    });
    this.setState((state) => ({
      ...state,
      todos: newTodos,
    }));
  }

  render() {
    return (
      <section>
        {/* eslint-disable-next-line react/prop-types */}
        <h3>{this.props.name}</h3>
        {/* The input field to enter To-Do's */}
        <form onSubmit={this.handleSubmit}>
          {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>
        <h4>All the tasks!</h4>
        <Count todos={this.state.todos}></Count>
        {/* The list of all the To-Do's, displayed */}
        <ul>{this.state.todos.map((todo) => this.renderTodo(todo))}</ul>
        {/* <ul>{this.state.todos.map((todo) => this.renderEditTodo(todo))}</ul> */}
      </section>
    );
  }
}

export default ClassInput;
