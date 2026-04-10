const bannerRepository = require('../repositories/banner.repository');
const bannerValidator = require('../validators/banner.validator');

class BannerService {
  getAllBanners() {
    return bannerRepository.findAll();
  }

  getEnabledBanners() {
    return bannerRepository.findEnabled();
  }

  getBannerById(id) {
    return bannerRepository.findById(id);
  }

  createBanner(data) {
    const { errors, data: validatedData } = bannerValidator.validate(data);

    if (errors.length > 0) {
      return { success: false, errors };
    }

    const result = bannerRepository.create(validatedData);

    return {
      success: true,
      id: result.lastInsertRowid
    };
  }

  updateBanner(id, data) {
    const existing = bannerRepository.findById(id);
    if (!existing) {
      return { success: false, notFound: true };
    }

    const { errors, data: validatedData } = bannerValidator.validate(data, existing);

    if (errors.length > 0) {
      return { success: false, errors };
    }

    bannerRepository.update(id, validatedData);
    return { success: true };
  }

  deleteBanner(id) {
    const existing = bannerRepository.findById(id);
    if (!existing) {
      return { success: false, notFound: true };
    }

    bannerRepository.delete(id);
    return { success: true };
  }
}

module.exports = new BannerService();
