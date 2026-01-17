/**
 * Тестовый скрипт для проверки системы разрешений
 * 
 * Этот скрипт проверяет базовую функциональность системы разрешений Warlock
 */

const { User } = require('./db.js');
const { checkUserPermissions } = require('./libs/validate_permissions.mjs');

console.log('=== Тестирование системы разрешений Warlock ===\n');

// Тестовые пользователи с разными уровнями доступа
const testUsers = [
    {
        id: 1,
        username: 'admin',
        permissions: {
            server_control: true,
            file_access: true,
            host_management: true,
            app_management: true,
            user_management: true,
            backup_management: true,
            firewall_management: true,
            cron_management: true
        }
    },
    {
        id: 2,
        username: 'operator',
        permissions: {
            server_control: true,
            file_access: true,
            host_management: false,
            app_management: false,
            user_management: false,
            backup_management: true,
            firewall_management: false,
            cron_management: false
        }
    },
    {
        id: 3,
        username: 'viewer',
        permissions: {
            server_control: false,
            file_access: true,
            host_management: false,
            app_management: false,
            user_management: false,
            backup_management: false,
            firewall_management: false,
            cron_management: false
        }
    }
];

// Тестовые наборы разрешений для различных действий
const testScenarios = [
    {
        name: 'Запуск/остановка сервера',
        requiredPermissions: ['server_control']
    },
    {
        name: 'Доступ к файлам сервера',
        requiredPermissions: ['file_access']
    },
    {
        name: 'Добавление нового хоста',
        requiredPermissions: ['host_management']
    },
    {
        name: 'Установка нового игрового сервера',
        requiredPermissions: ['app_management']
    },
    {
        name: 'Управление пользователями',
        requiredPermissions: ['user_management']
    },
    {
        name: 'Управление бэкапами',
        requiredPermissions: ['backup_management']
    },
    {
        name: 'Управление фаерволом',
        requiredPermissions: ['firewall_management']
    },
    {
        name: 'Управление cron задачами',
        requiredPermissions: ['cron_management']
    },
    {
        name: 'Комплексное действие (управление сервером + файлами)',
        requiredPermissions: ['server_control', 'file_access']
    }
];

// Выполняем тесты
testUsers.forEach(user => {
    console.log(`Пользователь: ${user.username} (ID: ${user.id})`);
    console.log(`Разрешения: ${JSON.stringify(user.permissions, null, 2)}`);
    console.log('\nРезультаты проверки:');
    
    testScenarios.forEach(scenario => {
        const hasPermission = checkUserPermissions(user, scenario.requiredPermissions);
        const status = hasPermission ? '✓ Разрешено' : '✗ Запрещено';
        console.log(`  - ${scenario.name}: ${status}`);
    });
    
    console.log('\n' + '='.repeat(60) + '\n');
});

console.log('Тестирование завершено!');