import CustomReUsableComponent from "./CustomReUsableComponent";

const AnotherComponentThatNeedsCounter = () => {
  return (
    <div>
      <h3>Another Component That Needs Counter</h3>
      <CustomReUsableComponent />
    </div>
  );
};

export default AnotherComponentThatNeedsCounter;
