import { useState } from "react";
import { Settings, Plus, Trash2 } from "lucide-react";

const InteractiveWidget = ({
  title,
  icon: Icon,
  color,
  moduleId,
  items = [],
  onAddItem,
  onToggleItem,
  onDeleteItem,
}) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onAddItem(moduleId, inputValue);
    setInputValue("");
  };

  return (
    <div className="widget">
      <div className="widget-header">
        <div className="widget-title" style={{ color: color }}>
          {Icon && <Icon size={20} />}
          {title}
        </div>
        <button
          className="btn-ghost"
          style={{ padding: "0.25rem" }}
          title="Configurações do módulo"
        >
          <Settings size={16} />
        </button>
      </div>

      <div className="widget-body">
        {items.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              color: "var(--text-muted)",
              marginTop: "2rem",
              fontSize: "0.9rem",
            }}
          >
            Nenhum item adicionado ainda.
            <br />
            Comece a organizar!
          </div>
        ) : (
          <ul className="widget-list">
            {items.map((item) => (
              <li
                key={item.id}
                className={`widget-list-item ${item.completed ? "completed" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => onToggleItem(moduleId, item.id)}
                  style={{
                    width: "1.1rem",
                    height: "1.1rem",
                    accentColor: color,
                  }}
                />
                <span>{item.text}</span>
                <button
                  onClick={() => onDeleteItem(moduleId, item.id)}
                  title="Excluir"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form className="widget-input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder={`Adicionar em ${title}...`}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">
          <Plus size={18} />
        </button>
      </form>
    </div>
  );
};

export default InteractiveWidget;
