import './App.css';
import UseStateHook from './Components/useStateHook';
import UseEffectHook from './Components/useEffectHook';
import UseRefHook from './Components/useRefHook';
import { UseReducer } from './Components/useReducer';
import { UseMemoHook } from './Components/useMemoHook';
import { UseCallbackHook } from './Components/useCallbackHook';
import UseContextHook from './Components/useContextHook';
import { Sample } from './Components/Sample';
import { UseReducerHook } from './Components/useReducerHook';
import { UseLayoutEffectHook } from './Components/useLayoutEffectHook';
import { Practice } from './Components/practice';

function App() {
  return (
    <div className="App">
      {/* <UseStateHook style={{border:"1px solid green"}}/>
      <UseEffectHook/>
      <UseReducer/>
      <UseRefHook/>

      <UseMemoHook/>
      <UseCallbackHook/>
      <UseContextHook/> */}
      {/* <Sample/> */}
      <UseReducer/>
      <Practice/>

      {/* <UseReducerHook/> */}
      {/* <UseLayoutEffectHook/> */}
    </div>
  );
}

export default App;
