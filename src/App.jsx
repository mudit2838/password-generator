import { useState, useCallback, useEffect, useRef } from "react"

function App() {

  const [length, setLength] = useState(10);
  const [isNumberAllowed, setIsNumberAllowed] = useState(false);
  const [isCharAllowed, setIsCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef()
  const passwordRef = useRef(null)

  const passwordgenerator = useCallback(() => {
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    if (isNumberAllowed) { str += "1234567890"; }
    if (isCharAllowed) { str += "~`!@#$%^&*(){}[]''+=_-"; }

    for (let i = 1; i < length; i++) {
      let CharIndex = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(CharIndex);
    }

    setPassword(pass);
  }, [length, isNumberAllowed, isCharAllowed])

  const copyPasswordToOurClipboard = useCallback(() => {
    passwordRef.current?.select()
    // passwordRef.current?.setSelectionRange(0,25) 
    window.navigator.clipboard.writeText(password)
  }, [password])

  // passwordgenerator()

  useEffect(() => {
    passwordgenerator()
  }, [length, isNumberAllowed, isCharAllowed, passwordgenerator])

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-xl my-8 text-orange-400 bg-gray-600 px-4 py-3" >
        <h1 className="text-xl text-white my-3 text-center">Password Generator</h1>
        <div className="flex rounded-xl shadow-md overflow-hidden mb-4">
          <input type="text" name="" id="" value={password} className="outline-none w-full py-1 px-3" placeholder="password" readOnly style={{ backgroundColor: "white" }}
            ref={passwordRef}
          />
          <button
            className="outlinee-none bg-blue-400 text-white px-3 py-0.5 shrink-0"
            onClick={copyPasswordToOurClipboard}
          >copy</button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input type="range" name="" id=""
              min={10}
              max={80}
              value={length}
              className="cursor-pointer"
              onChange={(e) => { setLength(e.target.value) }}
            />
            <label htmlFor="">Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox"
              name=""
              id="numberInput"
              defaultChecked={isNumberAllowed}
              onChange={() => setIsNumberAllowed((prev) => !prev)}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input type="checkbox"
              name=""
              id="charInput"
              defaultChecked={isCharAllowed}
              onChange={() => setIsCharAllowed((prev) => !prev)}
            />
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App