import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Memo from './useMemo/Memo'
import CallbackDemo from './useCallback/CallbackDemo'
import OptimisticDemo1 from './useOptimistic/OptimisticDemo1'
import OptimisticDemo2 from './useOptimistic/OptimisticDemo2'
import NewsletterForm from './useActionState/Actions'
import FormStatusDemo from './useFormState/FormState'
//import FormStatusDemo from './useFormState/FormStateDemo'
import ImperativeDemo from './useImperativeHandle/ImperativeHandleDemo'
import EffectEventDemo from './useEffectEvent/EffectEventDemo'
import DebugValueDemo from './useDebugValue/DebugValueDemo'
import SyncExternalStoreDemo from './useExternalSyncStore/ExternalStore'
import LayoutEffectDemo from './useLayoutEffect/LayoutEffectDemo'
import CallbackPractise from './useCallback/CallbackPractise'
import LayoutPractise from './useLayoutEffect/LayoutPractise'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* <Memo/> */}
      {/* <CallbackDemo/> */}
      {/* <OptimisticDemo1/> */}
      {/* <OptimisticDemo2/> */}
     {/* <NewsletterForm/> */}
     {/* <FormStatusDemo/> */}
     {/* <ImperativeDemo/> */}
     {/* <EffectEventDemo/>  */}
     {/* <DebugValueDemo/> */}
     {/* <SyncExternalStoreDemo/> */}
     {/* <LayoutEffectDemo/> */}
      {/* <LayoutPractise/> */}
     <CallbackPractise/>
    </div>
  )
}

export default App
