const ConditionTag = ({ condition }) => {
  const colors = {
    "Like New": "bg-green-500",
    Good: "bg-yellow-500",
    Fair: "bg-red-500",
  };

  return (
    <span className={`${colors[condition]} text-white px-3 py-1 rounded-full`}>
      {condition}
    </span>
  );
};

export default ConditionTag;
