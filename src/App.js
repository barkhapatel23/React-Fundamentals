import logo from './logo.svg';
import './App.css';
import Lab1 from './Lab1';
import Greeting from './Greeting';
import UserCard from './UserCard';
import Counter from './Counter';
import ClickButton from './ClickButton';
import InputForm from './InputForm';
import LoginLogout from './LoginLogout';
import VotingEligibility from './VotingEligibility';
import FruitList from './FruitList';
import UserList from './UserList';
import UserForm from './UserForm';
import ValidatedForm from './ValidatedForm';
import UsersData from './UsersData';
import LifecycleDemo from './LifecycleDemo';
import Counters from './Counters';
import UseEffect from './UseEffect';

function App() {
  return (
    <>
    <div className="App">
      <h2>"Hello, React!"</h2>
    </div>
    <Lab1 />
    <div>
      <Greeting name="John" />
    </div>
    <UserCard  name="John Doe"  age={25}  location="New York" />
    <Counter />
    <ClickButton />
    <InputForm />
    <LoginLogout />
    <VotingEligibility />
    <FruitList />
    <UserList />
    <UserForm />
    <ValidatedForm />
    <UsersData />
    <LifecycleDemo />
    <Counters />
    <UseEffect />
  

    </>
  );
}

export default App;
