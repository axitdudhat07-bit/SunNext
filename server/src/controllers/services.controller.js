
const Service = require("../models/Service");

// Get all published services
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

// Get single service by slug
const getServiceBySlug = async (req, res, next) => {
    try {
        const { slug } = req.params;

        const service = await Service.findOne({
            slug,
            isPublished: true
        }).lean();

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Service fetched successfully.",
            data: {
                service
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getServices,
    getServiceBySlug
};
