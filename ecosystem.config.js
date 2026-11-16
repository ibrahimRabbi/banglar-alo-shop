module.exports = {
    apps: [
        {
            name: 'banglar-alo-shop',
            script: 'node_modules/next/dist/bin/next',
            args: 'start -p 4001',
            cwd: './',
            instances: 1,
            exec_mode: 'fork',
            env: {
                NODE_ENV: 'production',
            },
        },
    ],
};