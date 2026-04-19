const { Command } = require('commander');
const program = new Command();
const fs = require('fs');

program
  .name('Todo')
  .description('CLI to Add, Delete and Complete Todo List')
  .version('0.8.0');



program.command('Add')
  .description('Add Todo Task')
  .argument("<file>", "file name")
  .argument("<task>", "task name")
  .action((file, task) => {

    fs.appendFile(file, `${task}\n`, (err) => {
      if (err) {
        console.log(err); 
      } 
      else {
        console.log("✅ Todo Task successfully Added");
      }
    });

  });



program.command('Delete')
  .description('Delete Todo Task')
  .argument("<file>", "file name")
  .argument("<task>", "task name")
  .action((file, task) => {

    fs.readFile(file, 'utf-8', (err, data) => {
      if (err) {
        console.log(err);
        return;
      }

      let tasks = data.split('\n');

     
      let updatedTasks = tasks.filter(t => t !== task);

      fs.writeFile(file, updatedTasks.join('\n'), (err) => {
        if (err) {
          console.log(err);
        } 
        else {
          console.log("🗑️ Task Deleted Successfully");
        }
      });

    });

  });



program.command('Complete')
  .description('Mark task as completed')
  .argument("<file>", "file name")
  .argument("<task>", "task name")
  .action((file, task) => {

    fs.readFile(file, 'utf-8', (err, data) => {
      if (err) {
        console.log(err);
        return;
      }

      let tasks = data.split('\n');

      let updatedTasks = tasks.map(t => {
        if (t === task) {
          return `✔ ${task}`;
        }
        return t;
      });

      fs.writeFile(file, updatedTasks.join('\n'), (err) => {
        if (err) {
          console.log(err);
        } 
        else {
          console.log("✔ Task Marked as Completed");
        }
      });

    });

  });


program.parse();