import { MdOutlineCheck, MdDeleteForever } from "react-icons/md";
import "./list.css";
export const Lists = ({ data, index, handleDeleteTask, handleCheck }) => {
  return (
    <li className="todo-items">
      
      <span className={data.completed ? "completed" : ""}>
        {data.text}
      </span>

      <button
        className="com-btn"
        onClick={() => handleCheck(index)}
      >
        <MdOutlineCheck />
      </button>

      <button
        className="del-btn"
        onClick={() => handleDeleteTask(data)}
      >
        <MdDeleteForever />
      </button>

    </li>
  );
};
