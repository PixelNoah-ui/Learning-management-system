import { Document, Query } from "mongoose";
interface QueryString {
  pages?: string;
  sort?: string;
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
    const excludeQuery = ["page", "sort"];
    excludeQuery.forEach((el) => delete queryObj[el]);
    for (const key in queryObj) {
      // Special case: category should map to category.slug
      if (key === "category") {
        if (Array.isArray(queryObj[key])) {
          queryObj["category.slug"] = { $in: queryObj[key] };
        } else {
          queryObj["category.slug"] = queryObj[key];
        }
        delete queryObj[key]; // remove old category
      } else if (Array.isArray(queryObj[key])) {
        queryObj[key] = { $in: queryObj[key] };
      }
    }
    this.query = this.query.find(queryObj);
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
    const limit = 12;
    const page = parseInt(this.queryString.page || "1", 10);
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}
