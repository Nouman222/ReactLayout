import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Card from "./Cards/DetailCard";
import WorkCard from "./Cards/WorkCard";
import BigCard from "./Cards/BigCard";

const DashBoard = ({ children }) => {
  return (
    <div>
      <div className="flex w-full h-screen">
        <Sidebar />
        <div className="w-full h-screen flex flex-col space-2.5">
          <div className="w-full">
            <Navbar />
          </div>
          <div className="flex justify-around flex-wrap gap-4 mt-4">
            <Card>
              <div>
                <img
                  className="rounded-full w-[80px] h-[80px]"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxiDmYfCYvxklL2Lpz3-oSfQPjHbzD6cZOpg&s"
                  alt="Speed"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <div>Session</div>
                <div>190,554,98</div>
              </div>
            </Card>
            <Card>
              <div>
                <img
                  className="rounded-full w-[100px] h-[100px]"
                  src="https://static.vecteezy.com/system/resources/thumbnails/029/271/062/small/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"
                  alt="User Profile"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <div>User</div>
                <div>15259,598</div>
              </div>
            </Card>
            <Card>
              <div>
                <img
                  className="rounded-full w-[80px] h-[80px]"
                  src="https://icons.veryicon.com/png/o/miscellaneous/simple-linetype-icon/eye-43.png"
                  alt="Spectaters"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <div>Views</div>
                <div>123,755,98</div>
              </div>
            </Card>
            <WorkCard>
              <div className="flex flex-col items-center justify-center ">
                <h4 className="p-2 bg-amber-100">Active visitors</h4>
                <div>
                  <img className="w-[150px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfC4oftXuey5OHPDz2w63R5moZ3w2VGsgaBg&s" alt="" />
                </div>
              </div>
            </WorkCard>
            <WorkCard>
              <div className="flex flex-col items-center justify-center  ">
                <h4 className="p-2 bg-amber-100">Regional Map</h4>
                <div className="mt-4">
                  <img className="w-[150px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj7Q85_eg-9HWZi13J-5enus7Rc3K0K5Xabw&s" alt="" />
                </div>
              </div>
            </WorkCard>
            <WorkCard>
              <div className="flex flex-col items-center justify-center ">
                <h4 className="p-2 bg-amber-100">Visitors By Type</h4>
                <div className="mt-4">
                  <img className="w-[150px]" src="https://plusroi.com/wp-content/uploads/2012/01/overview2-1024x671.jpg" alt="" />
                </div>
              </div>
            </WorkCard>
            <WorkCard>
              <div className="flex flex-col items-center justify-center ">
                <h4 className="p-2 bg-amber-100">Usage Statistics</h4>
                <div className="mt-4">
                  <img className="w-[150px]" src="https://www.demandsage.com/wp-content/uploads/2024/10/Smartphone-Penetration-Rate-In-The-United-States.png" alt="" />
                </div>
              </div>
            </WorkCard>
            <BigCard>
              <div className="flex flex-col items-center justify-center">
                <h4 className="p-2 bg-amber-100">Traffic Overview</h4>
                <div className="mt-4">
                  <img className="w-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1QaWneoGCU67euIz8-yjdxeADaJG7C9k2Zg&s" alt="" />
                </div>
              </div>
            </BigCard>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};
export default DashBoard;
