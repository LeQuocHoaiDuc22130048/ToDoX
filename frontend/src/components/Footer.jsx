import React from "react";

function Footer({ completedTasksCount = 0, activeTasksCount = 0 }) {
  return (
    <>
      {completedTasksCount + activeTasksCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {completedTasksCount > 0 && (
              <>
                Ngon 👏! Mày đã xong {completedTasksCount}{" "}
                {completedTasksCount > 0 && `, remaining ${activeTasksCount}`}
              </>
            )}

            {completedTasksCount === 0 && activeTasksCount > 0 && (
              <>Let's go 🚀! You have {activeTasksCount} tasks to do.</>
            )}
          </p>
        </div>
      )}
    </>
  );
}

export default Footer;
