import { Document, Query } from "mongoose";
interface QueryString {
  pages?: string;
  sort?: string;
  price_min?: string;
  price_max?: string;
  [key: string]: any;
}
export class ApiFeature<T extends Document> {
  public query: Query<T[], T>;
  public queryString: QueryString;
  constructor(query: Query<T[], T>, queryString: QueryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excludeQuery = ["page", "sort", "price_min", "price_max"];
    excludeQuery.forEach((el) => delete queryObj[el]);
    for (const key in queryObj) {
      if (key === "category") {
        if (Array.isArray(queryObj[key])) {
          queryObj["category.slug"] = { $in: queryObj[key] };
        } else {
          queryObj["category.slug"] = queryObj[key];
        }
        delete queryObj[key];
      } else if (Array.isArray(queryObj[key])) {
        queryObj[key] = { $in: queryObj[key] };
      }
    }
    this.query = this.query.find(queryObj);

    if (this.queryString.price_min || this.queryString.price_max) {
      const priceFilter: any = {}; //this
      if (this.queryString.price_min) {
        priceFilter.$gte = Number(this.queryString.price_min);
      }
      if (this.queryString.price_max) {
        priceFilter.$lte = Number(this.queryString.price_max);
      }

      this.query = this.query.find({ price: priceFilter });
    }

    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortOptions: Record<string, string> = {
        latest: "-createdAt",
        price_asc: "price",
        price_desc: "-price",
      };

      const sortBy = sortOptions[this.queryString.sort];
      if (sortBy) {
        this.query = this.query.sort(sortBy);
      }
    }
    return this;
  }

  pagination() {
    const limit = 8;
    const page = parseInt(this.queryString.page || "1", 10);
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}
