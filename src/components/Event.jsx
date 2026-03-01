// Event component
// This represents a single event inside a calendar cell
const Event = (props) => {
  return (
    <td className={"Event " + props.color}>

        {/* Display event name passed from parent */}
      <h5>{props.event}</h5>

    </td>
  )
}

// Export so Calendar can use it
export default Event