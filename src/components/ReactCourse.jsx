import MainContent from "./MainContent";
import AnotherComponentThatNeedsCounter from "./react/AnotherComponentThatNeedsCounter";

const ReactCourse = () => {
  return (
    <div className="main-wrapper">
      <div className="flex justifyContentBetween alignItemsCenter">
        <aside>
          <h3>Side component</h3>Side
        </aside>
        <section>
          <MainContent />
        </section>
        <AnotherComponentThatNeedsCounter />
      </div>
    </div>
  );
};

export default ReactCourse;
