import React from 'react'
import './Card.css'

function Card() {
    return (
       <div className='code-card'>
            <div className='window-buttons'>
                <span className='red'></span>
                <span className='yellow'></span>
                <span className='white'></span>
            </div>
                <pre className="code">
    <span className="pink">const</span>{" "}
    <span className="blue">coder</span> = {"{"}
    {"\n"}  <span className="property">name</span>:
    <span className="orange">'Sumit Mal'</span>,
    {"\n"}  <span className="property">skills</span>:
    [<span className="orange">'HTML'</span>,{" "}
    <span className="orange">'CSS'</span>,{" "}
    <span className="orange">'Bootstrap'</span>,{" "}
    <span className="orange">'JavaScript'</span>,
    {"\n"}           <span className="orange">'React'</span>,{" "}
    <span className="orange">'MySql'</span>,{" "}
    <span className="orange">'MongoDB'</span>],
    {"\n"}  <span className="property">hardWorker</span>:
    <span className="orange">true</span>,
    {"\n"}  <span className="property">quickLearner</span>:
    <span className="orange">true</span>,
    {"\n"}  <span className="property">problemSolver</span>:
    <span className="orange">true</span>,
    {"\n"}  <span className="property">hireable</span>:
    <span className="pink">function</span>() {"{"}
    {"\n"}    <span className="pink">return</span> (
    {"\n"}      <span className="cyan">this</span>.
    <span className="property">hardWorker</span> &&
    {"\n"}      <span className="cyan">this</span>.
    <span className="property">problemSolver</span> &&
    {"\n"}      <span className="cyan">this</span>.
    <span className="property">skills</span>.
    <span className="blue">length</span> &gt;= <span className="orange">5</span>
    {"\n"}    );
    {"\n"}  {"}"}
    {"\n"}{"}"};
  </pre>
            </div>
 

    )
}

export default Card