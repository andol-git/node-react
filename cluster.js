const cluster = require('cluster');

if (cluster.isMaster) {
    const numCPUs = require('os').cpus().length;
    console.log(`Master ${process.pid} is running`);  
    cluster.fork();
    cluster.fork();  
}else{
    console.log(`Worker ${process.pid} started`);
}