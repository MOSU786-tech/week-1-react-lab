// Importing the Event component so we can use it inside our calendar cells
import Event from "./Event" 

// Calendar component
// This will hold our weekly schedule grid
const Calendar = () => {
  return (
    <div className="Calendar">

      {/* Main schedule table */}
      <table>

        {/* Table Header (Days of the Week) */}
        <thead>
          <tr>
            <th></th>
            <th>Sunday</th>
            <th>Monday</th>
            <th>Tuesday</th>
            <th>Wednesday</th>
            <th>Thursday</th>
            <th>Friday</th>
            <th>Saturday</th>
          </tr>
        </thead>

        {/* Table Body (Time Slots) */}
        <tbody>

          {/* 8 AM Row */}
          <tr>
            <td className="time">8 am</td>

             {/* Example event in Sunday 8 am slot */}
            <Event event="Gym 💪" color="green"/>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <Event event="Coffee ☕" color="blue" />
            <td></td>
            <td></td>
          </tr>

          {/* 9 AM Row */}
          <tr>
            <td className="time">9 am</td>
            <td></td>
            <td></td>
            <Event event="Meeting 📊" color="pink" />
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 10 AM Row */}
          <tr>
            <td className="time">10 am</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 11 AM Row */}
          <tr>
            <td className="time">11 am</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 12 PM Row */}
          <tr>
            <td className="time">12 pm</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 1 PM Row */}
          <tr>
            <td className="time">1 pm</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 2 PM Row */}
          <tr>
            <td className="time">2 pm</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 3 PM Row */}
          <tr>
            <td className="time">3 pm</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 4 PM Row */}
          <tr>
            <td className="time">4 pm</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* 5 PM Row */}
          <tr>
            <td className="time">5 pm</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* Added more rows later up to 5 pm */}

        </tbody>
      </table>

    </div>
  )
}

export default Calendar