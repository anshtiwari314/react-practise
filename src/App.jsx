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
import ImperativeDemo from './useImperativeHandle/ImperativeHandleDemo'
import EffectEventDemo from './useEffectEvent/EffectEventDemo'
import DebugValueDemo from './useDebugValue/DebugValueDemo'
import SyncExternalStoreDemo from './useExternalSyncStore/ExternalStore'
import LayoutEffectDemo from './useLayoutEffect/LayoutEffectDemo'
import LayoutPractise from './useLayoutEffect/LayoutEffectDemo2'
import CallbackPractise from './useCallback/CallbackPractise'
import ActionsPractise from './useActionState/ActionsPractise'
import EffectEventPractise from './useEffectEvent/EffectEventPractise'
import OptimisticPractise from './useOptimistic/OptimisticPractise'

import { Provider } from 'react-redux';
import { store } from './app/store';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={store}>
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
      {/* <ActionsPractise/> */}
      {/* <FormStatusPracise/> */}
      <OptimisticPractise/>
    </div>
    </Provider>
  )
}

export default App
