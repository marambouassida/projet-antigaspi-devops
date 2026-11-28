import { useCountUp } from "../hooks";

function StatCard({ label, value, suffix = "", decimals = 0 }) {
  const animated = useCountUp(Number(value) || 0);

  return (
    <div className="stat">
      <label>{label}</label>
      <strong>
        {animated.toFixed(decimals)} <span>{suffix}</span>
      </strong>
    </div>
  );
}
export default StatCard;