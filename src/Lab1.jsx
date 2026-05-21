import React from 'react'

const Lab1 = () => {
     const topic = "JSX";
  const description = "JSX allows us to write HTML inside JavaScript.";
  return (
    <div>
         <h1>Welcome to JSX</h1>
      <p>
        {topic} is used in React. {description}
      </p>
    </div>
  )
}

export default Lab1