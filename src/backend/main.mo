import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Float "mo:core/Float";
import Map "mo:core/Map";

actor {
  type Message = {
    role : Text;
    content : Text;
    timestamp : Time.Time;
  };

  type BudgetEntry = {
    category : Text;
    amount : Float;
    entryType : Text;
  };

  type BudgetSummary = {
    totalIncome : Float;
    totalExpenses : Float;
  };

  type Tips = {
    earning : [Text];
    saving : [Text];
    investing : [Text];
    budgeting : [Text];
  };

  let messages = Map.empty<Text, List.List<Message>>();
  let budgetEntries = Map.empty<Text, List.List<BudgetEntry>>();
  let tips = Map.empty<Text, List.List<Text>>();

  public shared ({ caller }) func saveMessage(sessionId : Text, message : Message) : async () {
    let newList = List.singleton<Message>(message);
    switch (messages.get(sessionId)) {
      case (null) {
        messages.add(sessionId, newList);
      };
      case (?existingList) {
        existingList.add(message);
      };
    };
  };

  public query ({ caller }) func getMessages(sessionId : Text) : async [Message] {
    switch (messages.get(sessionId)) {
      case (null) { [] };
      case (?messageList) { messageList.toArray() };
    };
  };

  public shared ({ caller }) func addBudgetEntry(userId : Text, entry : BudgetEntry) : async () {
    let newList = List.singleton<BudgetEntry>(entry);
    switch (budgetEntries.get(userId)) {
      case (null) {
        budgetEntries.add(userId, newList);
      };
      case (?existingList) {
        existingList.add(entry);
      };
    };
  };

  public shared ({ caller }) func addTip(category : Text, tip : Text) : async () {
    let newList = List.singleton(tip);
    switch (tips.get(category)) {
      case (null) {
        tips.add(category, newList);
      };
      case (?existingList) {
        existingList.add(tip);
      };
    };
  };

  public query ({ caller }) func getBudgetSummary(userId : Text) : async BudgetSummary {
    var totalIncome : Float = 0.0;
    var totalExpenses : Float = 0.0;

    switch (budgetEntries.get(userId)) {
      case (null) {};
      case (?entryList) {
        for (entry in entryList.values()) {
          if (entry.entryType == "income") {
            totalIncome += entry.amount;
          } else if (entry.entryType == "expense") {
            totalExpenses += entry.amount;
          };
        };
      };
    };

    {
      totalIncome;
      totalExpenses;
    };
  };

  public query ({ caller }) func getTips() : async Tips {
    var earningTips : [Text] = [];
    var savingTips : [Text] = [];
    var investingTips : [Text] = [];
    var budgetingTips : [Text] = [];

    for ((category, tipList) in tips.entries()) {
      switch (category) {
        case ("earning") { earningTips := tipList.toArray() };
        case ("saving") { savingTips := tipList.toArray() };
        case ("investing") { investingTips := tipList.toArray() };
        case ("budgeting") { budgetingTips := tipList.toArray() };
        case (_) {};
      };
    };

    {
      earning = earningTips;
      saving = savingTips;
      investing = investingTips;
      budgeting = budgetingTips;
    };
  };
};
