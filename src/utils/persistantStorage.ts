class LocalStorageService {
  private static instance: LocalStorageService;

  private constructor() {}

  // Singleton pattern to ensure a single instance
  public static getInstance(): LocalStorageService {
    if (!LocalStorageService.instance) {
      LocalStorageService.instance = new LocalStorageService();
    }
    return LocalStorageService.instance;
  }

  // Save data to local storage with expiry time in minutes
  public setItem(key: string, value: any, expiryInMinutes: number): void {
    const now = new Date();
    const item = {
      value: value,
      expiry: now.getTime() + expiryInMinutes * 60 * 1000,
    };
    localStorage.setItem(key, JSON.stringify(item));
  }

  // Retrieve data from local storage
  public getItem(key: string): any | null {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) {
      return null;
    }

    const item = JSON.parse(itemStr);
    const now = new Date();

    // Check if the item is expired
    if (now.getTime() > item.expiry) {
      localStorage.removeItem(key);
      return null;
    }

    return item.value;
  }

  // Remove item from local storage
  public removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  // Clear all items from local storage
  public clear(): void {
    localStorage.clear();
  }
}

export default LocalStorageService;
