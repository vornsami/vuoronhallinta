import './card.css'

function Card({
  topLeft,
  topCenter,
  topRight,
  bottomLeft,
  bottomCenter,
  bottomRight,
  children,
  background = "white",
  className = "",
  onClick,
  style = {},
  leftAction,
  rightAction,
}) {
    const renderAction = (action, position) => action && (
        <button
            className={`card-action card-action-${position}`}
            onClick={(e) => {
                e.stopPropagation();
                action.onClick();
            }}
          >
              {action.label || (position === "left" ? "←" : "→")}
        </button>
    );

    return (
        <article className={`base-card ${className}`} onClick={onClick} style={{ "--card-background": background, ...style }}>
            {renderAction(leftAction, "left")}
            <div className="card-header">
                <div>{topLeft}</div>
                <div>{topCenter}</div>
                <div>{topRight}</div>
            </div>

            <div className="card-content">
                {children}
            </div>

            <div className="card-footer">
                <div>{bottomLeft}</div>
                <div>{bottomCenter}</div>
                <div>{bottomRight}</div>
            </div>

            {renderAction(rightAction, "right")}
        </article>
    );
}

export default Card;
