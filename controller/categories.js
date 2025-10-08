

const Category = require("../models/Category");

exports.getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find(); // Синтаксийн алдааг засав

        res.status(200).json({
            success: true,
            data: categories,
        });
    } catch (error) { // Алдааг тодорхойлсон
        res.status(400).json({
            success: false,
            error: error, // Алдааг зөв ашигласан
        });
    }
};

exports.getCategory = (req, res, next) => {
    
    res.status(200).json({sucess: true,
        data: `${req.params.id} id-tai category medeellig ugnu `,
    })
}
exports.updateCategory = (req, res, next) => {
    
    res.status(200).json({sucess: true,
        data: `${req.params.id} id-tai category medeellig uurchilnu `,
    })
}


exports.createCategory = (req, res, next) => {
    
    res.status(200).json({sucess: true,
        data: `${req.params.id} shine  category medeellig vvsgene `,
    })
}

exports.deleteCategory = (req, res, next) => {
    
    res.status(200).json({sucess: true,
        data: `${req.params.id} id-tai category medeellig delete hiine `,
    })
}