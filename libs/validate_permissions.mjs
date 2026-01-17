import { User } from '../db.js';

/**
 * Middleware для проверки разрешений пользователя
 * @param {Array<string>} requiredPermissions - Массив требуемых разрешений
 * @returns {Function} - Middleware функция
 */
export const validatePermissions = (requiredPermissions) => {
	return async (req, res, next) => {
		if (process.env.SKIP_AUTHENTICATION === 'true' || process.env.SKIP_AUTHENTICATION === '1') {
			// Если аутентификация отключена, пропускаем проверку разрешений
			return next();
		}

		if (!req.session || !req.session.user) {
			return res.status(401).json({ 
				success: false, 
				error: 'Authentication required' 
			});
		}

		const userId = req.session.user;
		
		try {
			const user = await User.findByPk(userId);
			if (!user) {
				return res.status(401).json({ 
					success: false, 
					error: 'User not found' 
				});
			}

			// Проверяем, есть ли у пользователя все необходимые разрешения
			const userPermissions = user.permissions || {};
			
			for (const permission of requiredPermissions) {
				if (!userPermissions[permission]) {
					return res.status(403).json({ 
						success: false, 
						error: `Insufficient permissions. Required: ${permission}` 
					});
				}
			}

			// Все проверки пройдены, продолжаем выполнение
			next();
		} catch (error) {
			console.error('Error validating permissions:', error);
			return res.status(500).json({ 
				success: false, 
				error: 'Internal server error' 
			});
		}
	};
};

/**
 * Функция для проверки разрешений без создания middleware
 * @param {Object} user - Объект пользователя
 * @param {Array<string>} requiredPermissions - Массив требуемых разрешений
 * @returns {boolean} - Результат проверки
 */
export const checkUserPermissions = (user, requiredPermissions) => {
	const userPermissions = user.permissions || {};
	
	for (const permission of requiredPermissions) {
		if (!userPermissions[permission]) {
			return false;
		}
	}
	
	return true;
};