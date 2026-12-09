const errorMiddleware = (err, req, res, next) => {
	const statusCode = err.statusCode || err.status || 500;
	res.status(statusCode).json({
		success: false,
		message: err.message || "Internal server Error",
	});
};

module.exports = errorMiddleware;