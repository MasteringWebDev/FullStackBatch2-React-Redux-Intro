import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useSelector, useDispatch } from 'react-redux'
import { useRef } from 'react'
import { updateName, updateEmail, updatePassword } from '../store/actions/user'

function User() {
  const name = useSelector(store => store.userReducer.name)
  const email = useSelector(store => store.userReducer.email)
  const password = useSelector(store => store.userReducer.password)

  const nameRef = useRef()
  const emailRef = useRef()
  const passwordRef = useRef()

  const dispatch = useDispatch()
  
  return (
    <div>
      <h1>User</h1>
      <div>
        <h3>Your responses</h3>
        <ul>
          <li>Name: {name}</li>
          <li>Email: {email}</li>
          <li>Password: {password}</li>
        </ul>
      </div>
      
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control 
            type="text" 
            placeholder="Enter your name" 
            ref={nameRef}
          />
          <Button 
            type="button" 
            variant="primary"
            onClick={() => dispatch(updateName(nameRef.current.value))}
          >
            Save name
          </Button>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control 
            type="email" 
            placeholder="Enter your email" 
            ref={emailRef}
          />
          <Button 
            type="button" 
            variant="primary"
            onClick={() => dispatch(updateEmail(emailRef.current.value))}
          >
            Save email
          </Button>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control 
            type="password" 
            placeholder="Enter your password" 
            ref={passwordRef}
          />
          <Button 
            type="button" 
            variant="primary"
            onClick={() => dispatch(updatePassword(passwordRef.current.value))}
          >
            Save password
          </Button>
        </Form.Group>
      </Form>
    </div>
  )
}

export default User