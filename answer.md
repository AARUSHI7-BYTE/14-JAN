Package Managers
What is a package manager?
Why do we need package managers in backend development?
Problems faced if package managers are not used

.Package manager is one thing that automatically donwloads and manages the file. We need package managers for database handling, for authentication . A package manager makes it easier by installing the library and keep everything consistent throughout different systems.Without package managers, developers would need to manually download, update, and manage every library and its sub-dependencies. This leads to version mismatches, missing files, difficulty in collaborating with teams, and increased chances of bugs or broken code. It also becomes very hard to reproduce the same environment on another machine, slowing down development and causing unnecessary errors.

What is NPM?
Why is NPM important for Node.js applications?
How NPM helps in managing dependencies

.NPM (Node Package Manager) is the default package manager for Node.js. It is called default because it is inbuilt and it doesnt needs to be installed. Npm is important for node.js applications since it allows us to download inbuilt packages which makes coding easier we can just import them and write code.NPM manages dependencies by automatically installing required packages along with their sub-dependencies, tracking their exact versions in files like package.json and package-lock.json. This ensures that every developer working on the project uses the same versions, preventing conflicts and keeping the application stable and easy to set up.

What is the command used to initialize a backend (Node.js) project?
Explain what npm init and npm init -y do

.npm init is the command used for initialize a backend project now npm init is for initializing and for starting the project and for naming the package and all but npm init -y do is that they would create package.json basically node modules.

Explain the purpose and importance of:

package.json
node_modules
package-lock.json

.package-lock.json tells us about the dependencies , types whenever we install new we can check there and like cgs to esm can also be changed there only. package.json is the main configuration file for a Node.js project. It stores project information (name, version, author), scripts, and most importantly, the list of dependencies your project needs. node_modules is the folder where all installed packages and their sub-dependencies are stored physically in your project.