import apiClient from './api';

const rows = (result, key) =>
  Array.isArray(result) ? result : (result?.[key] || []);

const csv = (value) =>
  Array.isArray(value)
    ? value
    : String(value || '')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean);

const normalize = (trainer) => ({
  ...trainer,
  id: trainer._id,
  name: trainer.name || trainer.userId?.name || '',
  email: trainer.email || trainer.userId?.email || '',
  phone: trainer.phone || trainer.userId?.phone || '',
  role: trainer.role || 'Trainer',
  branch: (trainer.branchIds || [])
    .map((branch) => branch?.name)
    .filter(Boolean)
    .join(', '),
  experience: trainer.experienceYears
    ? `${trainer.experienceYears} Years`
    : '',
  reviews: trainer.totalReviews || 0,
  clients: trainer.clients || 0,
  avatar: trainer.userId?.avatar || '',
});

async function trainerPayload(data) {
  let branchIds = data.branchIds;

  if (!branchIds && data.branch) {
    const branchName = String(data.branch).trim();

    const branches = rows(
      await apiClient.get('/branches', {
        params: { search: branchName, limit: 100 }
      }),
      'branches'
    );

    const branch = branches.find(
      (item) =>
        item.name?.toLowerCase() === branchName.toLowerCase()
    );

    if (!branch) {
      throw new Error('Selected branch was not found.');
    }

    branchIds = [branch._id];
  }

  return {
    name: String(data.name || '').trim(),
    email: data.email || '',
    phone: data.phone || '',
    role: data.role || 'Trainer',
    branchIds: branchIds || [],
    specialties: csv(data.specialties),
    certifications: csv(data.certifications),
    bio: data.bio || '',
    experienceYears:
      Number.parseInt(data.experience, 10) ||
      Number(data.experienceYears) ||
      0,
    hourlyRate: Number(data.hourlyRate) || 0,
  };
}

export const trainerService = {
  async getAllTrainers(params = {}) {
    const query = { ...params };
    const selectedBranch = query.branch;

    delete query.branch;

    let trainers = rows(
      await apiClient.get('/trainers', { params: query }),
      'trainers'
    ).map(normalize);

    if (selectedBranch && selectedBranch !== 'All') {
      trainers = trainers.filter((trainer) =>
        trainer.branch.includes(selectedBranch)
      );
    }

    return trainers;
  },

  async getTrainerById(id) {
    return normalize(
      await apiClient.get(`/trainers/${id}`)
    );
  },

  async createTrainer(data) {
    const payload = await trainerPayload(data);

    return normalize(
      await apiClient.post('/trainers', payload)
    );
  },

  async updateTrainer(id, data) {
    const update = {};

    if (data.name !== undefined) {
      update.name = String(data.name).trim();
    }

    if (data.email !== undefined) {
      update.email = data.email;
    }

    if (data.phone !== undefined) {
      update.phone = data.phone;
    }

    if (data.role !== undefined) {
      update.role = data.role;
    }

    if (data.specialties !== undefined) {
      update.specialties = csv(data.specialties);
    }

    if (data.certifications !== undefined) {
      update.certifications = csv(data.certifications);
    }

    if (data.bio !== undefined) {
      update.bio = data.bio || '';
    }

    if (data.experience !== undefined || data.experienceYears !== undefined) {
      update.experienceYears =
        Number.parseInt(data.experience, 10) ||
        Number(data.experienceYears) ||
        0;
    }

    if (data.hourlyRate !== undefined) {
      update.hourlyRate = Number(data.hourlyRate) || 0;
    }

    if (data.branchIds !== undefined) {
      update.branchIds = data.branchIds;
    } else if (data.branch !== undefined) {
      const branchName = String(data.branch || '').trim();

      if (branchName) {
        const branches = rows(
          await apiClient.get('/branches', {
            params: { search: branchName, limit: 100 }
          }),
          'branches'
        );

        const branch = branches.find(
          (item) =>
            item.name?.toLowerCase() === branchName.toLowerCase()
        );

        if (!branch) {
          throw new Error('Selected branch was not found.');
        }

        update.branchIds = [branch._id];
      } else {
        update.branchIds = [];
      }
    }

    return normalize(
      await apiClient.put(`/trainers/${id}`, update)
    );
  },

  deleteTrainer: (id) =>
    apiClient.delete(`/trainers/${id}`),
};

export default trainerService;