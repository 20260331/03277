function success(res, data, message = '操作成功') {
  return res.json({
    success: true,
    data,
    message
  });
}

function error(res, message, statusCode = 500) {
  return res.status(statusCode).json({
    success: false,
    message
  });
}

function notFound(res, message = '资源不存在') {
  return error(res, message, 404);
}

function badRequest(res, message = '请求参数错误') {
  return error(res, message, 400);
}

function unauthorized(res, message = '未登录或登录已过期') {
  return error(res, message, 401);
}

module.exports = {
  success,
  error,
  notFound,
  badRequest,
  unauthorized
};
