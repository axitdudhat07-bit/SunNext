const Service = require("../models/Service");

const getServices = async (req, res, next) => {
    try {
        const services = await Service.find({
            isPublished: true
        })
            .sort({ order: 1 })
            .lean();

        if (services.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No published services found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Services fetched successfully.",
            data: {
                page: "services",
                services
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getServices
};