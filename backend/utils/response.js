exports.success = (data, message = "OK") => {
    return {
        success: true,
        message,
        data
    };
};

exports.error = (message = "Erro", code = 500) => {
    return {
        success: false,
        message,
        data: null,
        code
    };
};